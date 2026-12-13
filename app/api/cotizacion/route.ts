import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import {
  contactProjectTypes,
  emailPattern,
  phonePattern,
  photoByteLimit,
  photoTypes,
  referenceLimit,
} from '@/lib/contact';
import { siteUrl } from '@/lib/site-config';

export const runtime = 'nodejs';
const allowedProjects = new Set<string>(contactProjectTypes);
const validPhone = new RegExp(`^${phonePattern}$`);
const validEmail = new RegExp(`^${emailPattern}$`);
const textByteLimit = 20_000;
const invalidPhoto = () =>
  NextResponse.json({ field: 'foto', error: 'Foto no válida.' }, { status: 400 });

// Restrict decoders before loading Sharp. Never forward the uploaded file or its name.
async function photoAttachment(photo: File) {
  const bytes = Buffer.from(await photo.arrayBuffer());
  const format = bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))
    ? 'jpeg'
    : bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      ? 'png'
      : bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP'
        ? 'webp'
        : null;
  if (!format || photo.type !== 'image/' + format) return null;

  const { default: sharp } = await import('sharp');
  const image = sharp(bytes, { limitInputPixels: 25_000_000, failOn: 'warning' });
  const meta = await image.metadata();
  if (meta.format !== format || (meta.pages ?? 1) > 1) return null;
  const content = await image.autoOrient()
    .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
    .flatten({ background: 'white' })
    .jpeg({ quality: 84 })
    .toBuffer();
  return { filename: 'espacio.jpg', contentType: 'image/jpeg', content };
}
const invalidRequest = () =>
  NextResponse.json(
    { error: 'Los datos enviados no son válidos.' },
    { status: 400 },
  );
const cleanString = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';
const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && ![new URL(request.url).origin, siteUrl].includes(origin)) {
    return NextResponse.json(
      { error: 'Origen no permitido.' },
      { status: 403 },
    );
  }
  const contentType = request.headers.get('content-type') ?? '';
  const mediaType = contentType.split(';')[0].trim().toLowerCase();
  const multipart = mediaType === 'multipart/form-data';
  if (!multipart && mediaType !== 'application/json') {
    return NextResponse.json(
      { error: 'Formato no compatible.' },
      { status: 415 },
    );
  }
  const maximumBytes = textByteLimit + (multipart ? photoByteLimit + 2048 : 0);
  if (Number(request.headers.get('content-length')) > maximumBytes) {
    return NextResponse.json(
      { error: 'Solicitud demasiado grande.' },
      { status: 413 },
    );
  }

  // Bound the actual stream too; Content-Length is not always present.
  const reader = request.body?.getReader();
  if (!reader) return invalidRequest();
  let body: Record<string, unknown>;
  let photo: File | undefined;
  try {
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maximumBytes) {
        await reader.cancel();
        return NextResponse.json(
          { error: 'Solicitud demasiado grande.' },
          { status: 413 },
        );
      }
      chunks.push(value);
    }
    const bytes = Buffer.concat(chunks, size);
    let text: string;
    if (multipart) {
      const data = await new Response(bytes, { headers: { 'Content-Type': contentType } }).formData();
      const payload = data.get('datos');
      const file = data.get('foto');
      if (typeof payload !== 'string' || Buffer.byteLength(payload) > textByteLimit ||
          Array.from(data.keys()).length !== 2) return invalidRequest();
      if (!file || typeof file === 'string' || !file.size || file.size > photoByteLimit ||
          !photoTypes.includes(file.type)) return invalidPhoto();
      photo = file;
      text = payload;
    } else {
      text = bytes.toString('utf8');
    }
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
      return invalidRequest();
    body = parsed as Record<string, unknown>;
  } catch {
    return invalidRequest();
  } finally {
    reader.releaseLock();
  }

  const nombre = cleanString(body.nombre);
  const telefono = cleanString(body.telefono);
  const email = cleanString(body.email);
  const proyecto = cleanString(body.proyecto);
  const ubicacion = cleanString(body.ubicacion);
  const empresa = cleanString(body.empresa);
  const mensaje = cleanString(body.mensaje);
  const referencia = cleanString(body.referencia);
  const detalles = cleanString(body.detalles);
  if (cleanString(body.website)) return NextResponse.json({ success: true });
  const started = body.formStartedAt;
  if (
    typeof started !== 'number' ||
    !Number.isFinite(started) ||
    started <= 0 ||
    Date.now() - started < 2500
  )
    return invalidRequest();
  if (
    nombre.length < 2 ||
    nombre.length > 80 ||
    ubicacion.length < 2 ||
    ubicacion.length > 120 ||
    empresa.length > 120 ||
    mensaje.length < 10 ||
    mensaje.length > 2000 ||
    referencia.length > referenceLimit ||
    detalles.length > 400 ||
    email.length > 120
  )
    return invalidRequest();
  if (!validPhone.test(telefono)) return invalidRequest();
  if (email && !validEmail.test(email)) return invalidRequest();
  if (!allowedProjects.has(proyecto)) return invalidRequest();

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from =
    process.env.RESEND_FROM_EMAIL ||
    (process.env.NODE_ENV === 'development'
      ? 'Cotizaciones Web <onboarding@resend.dev>'
      : undefined);
  if (!apiKey || !to || !from) {
    console.error('Falta configurar el servicio de cotizaciones.');
    return NextResponse.json(
      {
        error:
          'El servicio de correo no está disponible. Contáctanos por WhatsApp.',
      },
      { status: 503 },
    );
  }
  const fields = [
    ['Nombre', nombre],
    ['Celular / WhatsApp', telefono],
    ['Correo', email || 'No proporcionado'],
    ['Tipo de proyecto', proyecto],
    ['Ubicación', ubicacion],
    ['Empresa / organización', empresa || 'No aplica'],
  ];
  if (referencia) fields.push(['Referencias de la galería', referencia]);
  if (detalles) fields.push(['Preferencias', detalles]);
  const attachment = photo ? await photoAttachment(photo).catch(() => null) : null;
  if (photo && !attachment) return invalidPhoto();
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email || undefined,
      ...(attachment && { attachments: [attachment] }),
      subject: `Nueva cotización - ${proyecto}`,
      text: `${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nDetalles del proyecto:\n${mensaje}`,
      html: `<div style="max-width:650px;margin:auto;padding:32px;font-family:Arial,sans-serif;color:#171717"><h1>Nueva solicitud de cotización</h1><p>Formulario de Cocinas Modernas</p><table style="width:100%;border-collapse:collapse">${fields.map(([label, value]) => `<tr><th style="padding:10px;text-align:left">${label}</th><td style="padding:10px">${escapeHtml(value)}</td></tr>`).join('')}</table><h2>Detalles del proyecto</h2><p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(mensaje)}</p></div>`,
    });
    if (error) {
      // Do not log message bodies, credentials or personal contact information.
      console.error('El proveedor de correo rechazó la cotización.');
      return NextResponse.json(
        { error: 'No se pudo enviar la cotización.' },
        { status: 502 },
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    console.error('No se pudo conectar con el servicio de correo.');
    return NextResponse.json(
      { error: 'No se pudo enviar la cotización.' },
      { status: 502 },
    );
  }
}

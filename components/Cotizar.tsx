'use client';

import { whatsappLink } from '@/lib/site-config';
import {
  contactProjectTypes,
  emailPattern,
  phonePattern,
  photoByteLimit,
  photoTypes,
  referenceLimit,
} from '@/lib/contact';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { CheckCircle2, LoaderCircle, MessageCircle, Send } from 'lucide-react';

const QuoteAssistant = dynamic(() => import('./QuoteAssistant'), {
  loading: () => <p role="status" className="text-sm">Abriendo asistente…</p>,
});

type CotizarProps = {
  defaultProject?: (typeof contactProjectTypes)[number];
};

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Errors = Record<string, string>;
type ProjectRequest = { project: string; reference: string };

const fieldClass = 'block min-h-12 w-full rounded-md border border-[#8b8278] bg-white px-3 py-2.5 text-base text-[#211e1b] placeholder:text-[#69625c] focus:border-[#816037] aria-invalid:border-red-800';
const labelClass = 'mb-1.5 block text-sm font-semibold';

const questions: Record<string, [string, string]> = {
  'Cocina residencial': ['¿Qué distribución prefieres?', 'En L, con isla, en un solo frente…'],
  'Mueble de baño': ['¿Cómo quieres distribuir el mueble?', 'Dos lavamanos, gavetas, espejo…'],
  'Clóset residencial': ['¿Qué necesitas guardar?', 'Ropa larga, zapatos, maletas…'],
  'Centro de entretenimiento': ['¿Qué equipos quieres integrar?', 'TV de 55 pulgadas, barra de sonido…'],
  'Remodelación residencial': ['¿Qué área quieres renovar?', 'Baño, sala, terraza…'],
  'Mobiliario comercial o empresarial': ['¿Qué tipo de mobiliario buscas?', 'Recepción, exhibidores, escritorios…'],
  'Remodelación comercial o empresarial': ['¿Qué uso tendrá el espacio?', 'Clínica, tienda, salón de belleza…'],
  'Panelados, oficinas o áreas corporativas': ['¿Cómo se usará el espacio?', 'Sala de reuniones, puestos de trabajo…'],
  'Otro mueble a medida': ['¿Dónde irá el mueble?', 'Comedor, estudio, lavandería…'],
};

function photoError(file?: File) {
  if (!file) return '';
  if (!file.size || !photoTypes.includes(file.type)) return 'Elige una imagen JPG, PNG o WebP.';
  if (file.size > photoByteLimit) return 'Elige una foto de hasta 4 MB.';
  return '';
}

function fieldError(field: Field) {
  if (field instanceof HTMLInputElement && field.type === 'file') {
    return photoError(field.files?.[0]);
  }
  const tooShort = 'minLength' in field && field.value.trim().length < field.minLength;
  if (field.validity.valid && !tooShort) return '';
  switch (field.name) {
    case 'nombre':
      return 'Escribe tu nombre con al menos 2 caracteres.';
    case 'telefono':
      return 'Escribe un teléfono de 7 a 15 dígitos, sin letras.';
    case 'proyecto':
      return 'Elige el tipo de proyecto que quieres cotizar.';
    case 'ubicacion':
      return 'Indica el sector o distrito del proyecto.';
    case 'email':
      return 'Usa un correo como nombre@ejemplo.com.';
    case 'mensaje':
      return 'Describe tu proyecto con al menos 10 caracteres.';
    default:
      return 'Revisa el valor de este campo.';
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id + '-error'} className="mt-1.5 text-sm text-red-800">
      {message}
    </p>
  ) : null;
}

export default function Cotizar({ defaultProject }: CotizarProps) {
  const [showAssistant, setShowAssistant] = useState(false);
  const [project, setProject] = useState<string>(defaultProject ?? '');
  const [preferences, setPreferences] = useState<Record<string, string>>({});
  const [reference, setReference] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);
  const photoInput = useRef<HTMLInputElement>(null);
  const section = useRef<HTMLElement>(null);
  const projectChosen = useRef(false);
  const submitting = useRef(false);
  const question = questions[project];
  const whatsappUrl = whatsappLink(
    ['Hola, quisiera cotizar un proyecto.', project, reference].filter(Boolean).join(' '),
  );

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [rateLimited, setRateLimited] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const result = useRef<HTMLDivElement>(null);
  const invalidField = useRef<Field | null>(null);
  const loading = status === 'loading';

  useEffect(() => {
    function onQuote(event: Event) {
      if (!(event instanceof CustomEvent) || submitting.current) return;
      const { project, reference } = (event as CustomEvent<ProjectRequest>).detail ?? {};
      if (typeof reference !== 'string') return;
      if (reference || !projectChosen.current) {
        setProject(contactProjectTypes.find(option => option === project) ?? '');
        setErrors(previous => ({ ...previous, proyecto: '' }));
      }
      if (!reference) return;
      projectChosen.current = true;
      setReference(reference.slice(0, referenceLimit));
      setStatus('idle');
      requestAnimationFrame(() => {
        section.current?.scrollIntoView({ block: 'start' });
        section.current?.querySelector<HTMLInputElement>('#nombre')?.focus({ preventScroll: true });
      });
    }
    window.addEventListener('quote-project', onQuote);
    return () => window.removeEventListener('quote-project', onQuote);
  }, []);

  useEffect(() => {
    // Wait for the associated error text to be in the accessibility tree.
    invalidField.current?.focus();
    invalidField.current = null;
  }, [errors]);

  useEffect(() => {
    if (status === 'success' || status === 'error') result.current?.focus();
  }, [status]);

  function fieldProps(name: string) {
    return {
      name,
      id: name,
      className: fieldClass,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      onChange: (event: React.ChangeEvent<Field>) => {
        if (name === 'proyecto') {
          projectChosen.current = true;
          setProject(event.currentTarget.value);
        }
        if (status === 'success' || status === 'error') setStatus('idle');
        if (errors[name] && !fieldError(event.currentTarget)) {
          setErrors((previous) => ({ ...previous, [name]: '' }));
        }
      },
    };
  }

  // Guarda el momento en que el usuario cargó/comenzó el formulario.
  // Nos ayuda a detectar envíos automáticos demasiado rápidos.
  const formStartedAt = useRef<number>(0);
  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const invalid: Errors = {};
    let firstInvalid: Field | undefined;
    for (const field of form.querySelectorAll<Field>('input, select, textarea')) {
      const message = fieldError(field);
      if (!message) continue;
      invalid[field.name] = message;
      firstInvalid ??= field;
    }
    setErrors(invalid);
    if (firstInvalid) {
      setStatus('idle');
      invalidField.current = firstInvalid;
      return;
    }

    submitting.current = true;
    setStatus('loading');
    setRateLimited(false);
    const formData = new FormData(form);
    const details = [
      formData.get('medidas') && 'Medidas aproximadas: ' + formData.get('medidas'),
      question && formData.get('preferencia') && question[0] + ' ' + formData.get('preferencia'),
    ].filter(Boolean).join(' · ');

    const data = {
      nombre: formData.get('nombre'),
      telefono: formData.get('telefono'),
      email: formData.get('email'),
      proyecto: formData.get('proyecto'),
      ubicacion: formData.get('ubicacion'),
      empresa: formData.get('empresa'),
      mensaje: formData.get('mensaje'),
      referencia: reference,
      detalles: details,

      // Anti-spam
      website: formData.get('website'),
      formStartedAt: formStartedAt.current,
    };

    try {
      const json = JSON.stringify(data);
      const file = photoInput.current?.files?.[0];
      const upload = new FormData();
      if (file) {
        upload.set('datos', json);
        upload.set('foto', file, 'espacio');
      }
      const response = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: file ? undefined : { 'Content-Type': 'application/json' },
        body: file ? upload : json,
        signal: AbortSignal.timeout(file ? 45_000 : 20_000),
      });

      if (!response.ok) {
        if (response.status === 429) {
          setRateLimited(true);
          setStatus('error');
          return;
        }
        if (file && (response.status === 413 ||
          (response.status === 400 && (await response.json()).field === 'foto'))) {
          invalidField.current = photoInput.current;
          setErrors({ foto: 'No se pudo procesar la foto. Elige otra imagen de hasta 4 MB o quítala.' });
          setStatus('idle');
          return;
        }
        throw new Error('No se pudo enviar la solicitud');
      }

      form.reset();
      setHasPhoto(false);
      setPreferences({});
      setReference('');
      projectChosen.current = false;
      setProject(defaultProject ?? '');

      // Reinicia el tiempo para un posible nuevo envío.
      formStartedAt.current = Date.now();

      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section
      ref={section}
      id="cotizar"
      tabIndex={-1}
      aria-labelledby="cotizar-titulo"
      className="bg-paper py-10 md:py-20"
    >
      <div className="site-width grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="cotizar-titulo" className="section-title">
            Cotiza tu proyecto
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-[#4d4943] md:text-lg">
            Cuéntanos qué necesitas y en qué zona. Por WhatsApp puedes compartir tus ideas y fotos directamente con nuestro equipo.
          </p>
          <div className="mt-5 flex flex-col items-start gap-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <button
              type="button"
              aria-haspopup="dialog"
              className="text-link text-left"
              onClick={() => setShowAssistant(true)}
            >
              Ayúdame a preparar mi consulta
            </button>
          </div>
          {showAssistant && (
            <QuoteAssistant
              initialProject={project}
              reference={reference}
              onClose={() => setShowAssistant(false)}
            />
          )}
        </div>

        <form
          method="post"
          noValidate
          aria-labelledby="cotizar-titulo"
          onSubmit={handleSubmit}
          aria-busy={loading}
          className="min-w-0 space-y-5"
        >
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          >
            <label htmlFor="website">Sitio web</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <fieldset disabled={loading} className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
            <legend className="mb-4 text-sm text-[#4d4943]">
              También puedes enviarnos este formulario. Los campos con * son obligatorios.
            </legend>
            {reference && (
              <div className="min-w-0 rounded-md bg-white p-4 sm:col-span-2">
                <p className={labelClass}>Referencias para la cotización</p>
                <p className="max-h-32 overflow-y-auto whitespace-pre-line text-sm [overflow-wrap:anywhere]">{reference}</p>
                <button type="button" onClick={() => setReference('')} className="min-h-11 text-sm underline">
                  Quitar referencias
                </button>
              </div>
            )}
            <div>
              <label htmlFor="nombre" className={labelClass}>Nombre completo *</label>
              <input
                {...fieldProps('nombre')}
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
              />
              <FieldError id="nombre" message={errors.nombre} />
            </div>
            <div>
              <label htmlFor="telefono" className={labelClass}>Celular / WhatsApp *</label>
              <input
                {...fieldProps('telefono')}
                type="tel"
                pattern={phonePattern}
                required
                minLength={7}
                maxLength={25}
                autoComplete="tel"
                inputMode="tel"
                placeholder="+507 6000-0000"
              />
              <FieldError id="telefono" message={errors.telefono} />
            </div>
            <div className="min-w-0">
              <label htmlFor="proyecto" className={labelClass}>Tipo de proyecto *</label>
              <select
                {...fieldProps('proyecto')}
                required
                value={project}
              >
                <option value="" disabled>Selecciona una opción</option>
                {contactProjectTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <FieldError id="proyecto" message={errors.proyecto} />
            </div>
            <div>
              <label htmlFor="ubicacion" className={labelClass}>Ubicación del proyecto *</label>
              <input
                {...fieldProps('ubicacion')}
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoComplete="off"
                placeholder="Sector o distrito"
              />
              <FieldError id="ubicacion" message={errors.ubicacion} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Correo electrónico <span className="font-normal">(opcional)</span>
              </label>
              <input
                {...fieldProps('email')}
                type="email"
                pattern={emailPattern}
                maxLength={120}
                autoComplete="email"
                spellCheck={false}
                placeholder="nombre@ejemplo.com"
              />
              <FieldError id="email" message={errors.email} />
            </div>
            <div>
              <label htmlFor="empresa" className={labelClass}>
                Empresa u organización <span className="font-normal">(opcional)</span>
              </label>
              <input
                {...fieldProps('empresa')}
                type="text"
                maxLength={120}
                autoComplete="organization"
              />
              <FieldError id="empresa" message={errors.empresa} />
            </div>
            {question && (
              <details className="sm:col-span-2">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold underline underline-offset-4">
                  Medidas y preferencias (opcional)
                  <span className="text-lg [[open]>&]:hidden" aria-hidden="true">+</span>
                  <span className="hidden text-lg [[open]>&]:inline" aria-hidden="true">−</span>
                </summary>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="medidas" className={labelClass}>Medidas aproximadas</label>
                    <input {...fieldProps('medidas')} maxLength={90} placeholder="Ancho y alto en cm o m…" />
                  </div>
                  <div>
                    <label htmlFor="preferencia" className={labelClass}>{question[0]}</label>
                    <input
                      {...fieldProps('preferencia')}
                      value={preferences[project] ?? ''}
                      maxLength={200}
                      placeholder={question[1]}
                      onChange={event => {
                        const value = event.currentTarget.value;
                        setPreferences(previous => ({ ...previous, [project]: value }));
                        setStatus('idle');
                      }}
                    />
                  </div>
                </div>
              </details>
            )}
            <div className="sm:col-span-2">
              <label htmlFor="mensaje" className={labelClass}>Cuéntanos sobre tu proyecto *</label>
              <textarea
                {...fieldProps('mensaje')}
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                placeholder="Describe qué te gustaría cambiar o qué problema quieres resolver…"
              />
              <FieldError id="mensaje" message={errors.mensaje} />
            </div>
            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="foto" className={labelClass}>Foto del espacio (opcional)</label>
              <p id="foto-ayuda" className="mb-2 text-sm leading-relaxed text-[#4d4943]">
                JPG, PNG o WebP de hasta 4 MB. Evita personas y documentos. Si envías el formulario,
                la foto llegará a nuestro equipo por correo, sin los metadatos originales. Para enviarla por WhatsApp, adjúntala en el chat.
              </p>
              <input
                ref={photoInput}
                id="foto"
                type="file"
                name="foto"
                accept={photoTypes.join(',')}
                aria-invalid={errors.foto ? true : undefined}
                aria-describedby={errors.foto ? 'foto-ayuda foto-error' : 'foto-ayuda'}
                className="block min-h-11 w-full min-w-0 truncate text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:bg-white file:px-3 file:font-semibold"
                onChange={event => {
                  const file = event.target.files?.[0];
                  setHasPhoto(Boolean(file));
                  setErrors(previous => ({ ...previous, foto: photoError(file) }));
                  setStatus('idle');
                }}
              />
              <FieldError id="foto" message={errors.foto} />
              {hasPhoto && (
                <button
                  type="button"
                  className="min-h-11 text-sm underline"
                  onClick={() => {
                    if (photoInput.current) photoInput.current.value = '';
                    setHasPhoto(false);
                    setErrors(previous => ({ ...previous, foto: '' }));
                    photoInput.current?.focus();
                  }}
                >
                  Quitar foto
                </button>
              )}
            </div>
          </fieldset>

          <div
            ref={result}
            role={status === 'error' ? 'alert' : 'status'}
            aria-atomic="true"
            tabIndex={-1}
            className="empty:hidden"
          >
            {status === 'success' && (
              <p className="flex items-start gap-3 rounded-md bg-green-50 p-4 text-green-900">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                Recibimos tu solicitud. Nos pondremos en contacto contigo.
              </p>
            )}
            {status === 'error' && (
              <p className="rounded-md bg-red-50 p-4 text-red-900">
                {rateLimited
                  ? 'Hay demasiadas solicitudes. Espera un minuto antes de volver a intentarlo o '
                  : 'No pudimos enviar tu solicitud. Inténtalo de nuevo o '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-black"
                >
                  escríbenos por WhatsApp
                </a>.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="button-primary w-full disabled:opacity-70 sm:w-auto"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                Enviando…
              </>
            ) : (
              <>
                Enviar solicitud
                <Send size={17} aria-hidden="true" />
              </>
            )}
          </button>
          <p className="max-w-xl text-sm leading-relaxed text-[#4d4943]">
            Al enviar esta solicitud aceptas que nos comuniquemos contigo para
            atender tu cotización.
          </p>
        </form>
      </div>
    </section>
  );
}

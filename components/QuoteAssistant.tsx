'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { contactProjectTypes } from '@/lib/contact';
import { whatsappLink } from '@/lib/site-config';
import Modal from './Modal';

type Project = (typeof contactProjectTypes)[number];
type Props = {
  initialProject: string;
  reference: string;
  onClose: () => void;
};

const options: Record<Project, string[]> = {
  'Cocina residencial': ['Lineal', 'En L', 'En U', 'Con isla', 'Con península'],
  'Clóset residencial': ['Puertas abatibles', 'Puertas corredizas', 'Vestidor abierto'],
  'Mueble de baño': ['Un lavamanos', 'Dos lavamanos', 'Mueble auxiliar'],
  'Centro de entretenimiento': ['Panel para TV', 'Mueble suspendido', 'Repisas con iluminación'],
  'Remodelación residencial': ['Cocina', 'Baño', 'Sala', 'Terraza'],
  'Mobiliario comercial o empresarial': ['Recepción', 'Exhibidores', 'Escritorios', 'Almacenamiento'],
  'Remodelación comercial o empresarial': ['Local comercial', 'Oficina', 'Clínica', 'Salón de belleza'],
  'Panelados, oficinas o áreas corporativas': ['Sala de reuniones', 'Puestos de trabajo', 'Panelado de pared'],
  'Otro mueble a medida': ['Lavandería', 'Dormitorio', 'Comedor', 'Estudio'],
};

const steps = ['¿Qué tienes en mente?', 'Cuéntanos sobre el espacio', 'Revisa tu consulta'];
const field = 'mt-2 block min-h-12 w-full rounded-md border border-[#8b8278] bg-white px-3 py-2 text-base font-normal';
const label = 'block text-sm font-semibold';

export default function QuoteAssistant({ initialProject, reference, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [project, setProject] = useState(() => contactProjectTypes.find(type => type === initialProject));
  const [detail, setDetail] = useState('');
  const [style, setStyle] = useState('');
  const [zone, setZone] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  const message = [
    'Hola, quisiera cotizar un proyecto de ' + project?.toLowerCase() + '.',
    detail && detail + '.',
    style && 'Estilo: ' + style + '.',
    zone.trim() && 'Zona: ' + zone.trim() + '.',
    date.trim() && 'Fecha deseada: ' + date.trim() + '.',
    note.trim(),
    reference,
  ].filter(Boolean).join(' ');

  return (
    <Modal label="Asistente de cotización" onClose={onClose} className="open:grid open:place-items-center">
      <div className="my-4 w-[min(36rem,calc(100vw-2rem))] min-w-0 rounded-md bg-paper px-5 pb-6 pt-3 text-walnut sm:px-8 sm:pb-8 [&_:focus-visible]:outline-brass!">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">Consulta por WhatsApp · {step + 1} de {steps.length}</p>
          <button
            type="button"
            data-modal-close
            className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-black/5"
            aria-label="Cerrar asistente"
            onClick={onClose}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <h2 ref={heading} tabIndex={-1} className="mb-5 mt-2 text-3xl font-semibold">
          {steps[step]}
        </h2>
        {step === 0 && (
          <div className="space-y-5">
            <label className={label}>
              Tipo de proyecto
              <select
                name="tipoAsistente"
                value={project ?? ''}
                className={field}
                onChange={event => {
                  setProject(contactProjectTypes.find(type => type === event.target.value));
                  setDetail('');
                }}
              >
                <option value="" disabled>Elige un proyecto</option>
                {contactProjectTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </label>
            {project && (
              <fieldset>
                <legend className={label}>¿Qué opción se acerca más a tu idea?</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {[...options[project], 'Necesito orientación'].map(option => (
                    <label
                      key={option}
                      className="flex min-h-12 cursor-pointer items-center gap-2 rounded-md border border-walnut/25 bg-white px-3 py-2 text-sm hover:border-brass has-checked:border-brass has-checked:bg-gold/20"
                    >
                      <input
                        type="radio"
                        className="size-4 shrink-0 accent-walnut"
                        name="detalleAsistente"
                        value={option}
                        checked={detail === option}
                        onChange={() => setDetail(option)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            <p className="text-sm text-muted">Prepara un mensaje en tres pasos. Tú decides cuándo enviarlo.</p>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-muted">Estos datos son opcionales. Nuestro equipo verificará las medidas durante la visita.</p>
            <label className={label}>
              ¿Qué estilo prefieres?
              <select name="estiloAsistente" value={style} onChange={event => setStyle(event.target.value)} className={field}>
                <option value="">Por definir</option>
                {['Minimalista', 'Moderno', 'Madera natural', 'Blanco y madera', 'Tonos oscuros'].map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className={label}>
              ¿En qué zona está el proyecto?
              <input name="zonaAsistente" autoComplete="off" maxLength={100} value={zone} onChange={event => setZone(event.target.value)} placeholder="Sector o distrito…" className={field} />
            </label>
            <label className={label}>
              ¿Para cuándo lo necesitas?
              <input name="fechaAsistente" autoComplete="off" maxLength={80} value={date} onChange={event => setDate(event.target.value)} placeholder="Por ejemplo, en dos meses…" className={field} />
            </label>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <label className={label}>
              ¿Algo más que quieras añadir? (opcional)
              <textarea name="notaAsistente" autoComplete="off" maxLength={400} rows={2} value={note} onChange={event => setNote(event.target.value)} placeholder="Me gustaría aprovechar la esquina…" className={field} />
            </label>
            <p className="max-h-44 overflow-y-auto rounded-md bg-white p-4 text-sm leading-relaxed [overflow-wrap:anywhere]" tabIndex={0}>{message}</p>
            <p className="text-sm text-muted">En WhatsApp podrás editar el mensaje y adjuntar fotos del espacio antes de enviarlo.</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            className="text-link"
            onClick={() => step === 0 ? onClose() : setStep(step - 1)}
          >
            {step === 0 ? 'Cerrar' : 'Atrás'}
          </button>
          {step === 2 ? (
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="button-primary">
              <MessageCircle size={17} aria-hidden="true" />
              Abrir WhatsApp
            </a>
          ) : (
            <button
              type="button"
              className="button-primary disabled:opacity-50"
              disabled={!project}
              onClick={() => setStep(step + 1)}
            >
              {step === 0 ? 'Continuar' : 'Ver mensaje'}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}

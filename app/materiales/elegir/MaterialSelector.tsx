'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import FinishCard from '@/components/FinishCard';
import { finishes, type Finish } from '@/data/finishes';

const quartzColors = finishes.filter(item => item.id.startsWith('cuarzo-'));
const boardColors = finishes.filter(item => item.group === 'Colores de tableros');

const questions = [
  { key: 'home', label: '¿Hay niños en casa?', choices: ['Sí', 'No'] },
  { key: 'surface', label: '¿Qué aspecto prefieres para el sobre?', choices: ['Uniforme', 'Piedra natural', 'Vetas continuas'] },
  { key: 'quartz', label: '¿Qué tono de cuarzo te interesa?', choices: quartzColors },
  { key: 'tone', label: '¿Qué tono te gusta para las puertas?', choices: boardColors },
  { key: 'light', label: '¿Qué detalle te interesa?', choices: ['Luz sobre el área de trabajo', 'Gavetas con rieles ocultos'] },
] as const;

type Preferences = Partial<Record<typeof questions[number]['key'], string>>;

export default function MaterialSelector() {
  const [answers, setAnswers] = useState<Preferences>({});
  const { home, surface, tone, light, quartz } = answers;
  const family = home === 'Sí';
  const stone = surface === 'Piedra natural' ? 'granito'
    : surface === 'Vetas continuas' && !family ? 'sinterizada' : 'cuarzo';
  const showQuartz = !!(home || surface) && stone === 'cuarzo';
  const surfaceId = showQuartz && quartz ? quartz : stone;
  const picks = [
    (home || surface) && finishes.find(f => f.id === surfaceId),
    tone && boardColors.find(f => f.id === tone),
    light && finishes.find(f => f.id === (light === 'Gavetas con rieles ocultos' ? 'blum' : 'led')),
  ].filter((option): option is Finish => !!option);
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div>
        {questions.filter(question => question.key !== 'quartz' || showQuartz).map(question => (
          <fieldset key={question.key} className="mb-6">
            <legend className="mb-2 font-semibold">{question.label}</legend>
            <div className={question.key === 'tone' || question.key === 'quartz'
              ? 'grid grid-cols-2 gap-2 sm:grid-cols-3' : 'flex flex-wrap gap-2'}>
              {question.choices.map(choice => {
                const sample = typeof choice === 'string' ? undefined : choice;
                const value = typeof choice === 'string' ? choice : choice.id;
                const selected = answers[question.key] === value;
                return (
                  <button key={value} type="button" aria-pressed={selected}
                    onClick={() => setAnswers({ ...answers, [question.key]: selected ? undefined : value })}
                    className="flex min-h-11 min-w-0 items-center gap-2 rounded-sm border border-walnut/40 px-2 py-1 text-left text-sm [overflow-wrap:anywhere] hover:border-walnut aria-pressed:bg-walnut aria-pressed:text-white">
                    {sample?.image && <Image width={32} height={32} src={sample.image} alt="" className="size-8 shrink-0 rounded-sm object-cover" />}
                    {sample?.color && <span className="size-8 shrink-0 rounded-sm border border-black/10" style={{ backgroundColor: sample.color }} />}
                    {sample?.name ?? value}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap items-center gap-4">
          {!!picks.length && <a className="button-primary lg:hidden" href="#resultado">Ver mi combinación ↓</a>}
          <button type="button" className="text-link" onClick={() => setAnswers({})}>Borrar respuestas</button>
        </div>
      </div>
      <section id="resultado" className="scroll-mt-24 bg-paper p-5 sm:p-7">
        <h2 className="font-display text-3xl">Tu combinación</h2>
        <div aria-live="polite" className="my-4 text-sm leading-relaxed">
          {picks.length ? <p>{picks.map(option => option.name).join(' · ')}</p>
            : <p>Elige una opción para ver las primeras sugerencias.</p>}
          {family && <p className="mt-2">
            Con niños en casa, solemos sugerir cuarzo y esquinas redondeadas. {surface === 'Piedra natural' && 'Si prefieres granito, revisemos también esa opción. '}
            Los golpes pueden dañar los cantos expuestos de la piedra sinterizada. Revisaremos el perfil y las zonas de paso contigo.
          </p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {picks.map(option => <FinishCard key={option.id} option={option} />)}
        </div>
        <p className="mt-4 text-sm text-muted">Las muestras son ilustrativas. Confirmamos tono, disponibilidad y acabado durante la visita.</p>
        <Link href="/galeria?favoritos=1" className="text-link mt-2">Ver mis favoritos →</Link>
      </section>
    </div>
  );
}

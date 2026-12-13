'use client';

import { Heart } from 'lucide-react';
import { useIdeas } from '@/lib/ideas';

export default function SaveIdea({ id, label, compact = false }: { id: string; label: string; compact?: boolean }) {
  const { ids, toggle } = useIdeas();
  const saved = ids.includes(id);
  return (
    <button
      type="button"
      aria-label={'Guardar en favoritos: ' + label}
      aria-pressed={saved}
      onClick={() => toggle(id)}
      className={compact
        ? 'absolute right-2 top-2 flex size-11 items-center justify-center rounded-full bg-white/95 text-walnut shadow-sm hover:bg-paper aria-pressed:text-[#8a392b]'
        : 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline'}
    >
      <Heart aria-hidden="true" size={19} fill={saved ? 'currentColor' : 'none'} />
      {!compact && (saved ? 'Guardado' : 'Guardar')}
    </button>
  );
}

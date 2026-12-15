import Image from 'next/image';
import type { Finish } from '@/data/finishes';
import SaveIdea from './SaveIdea';

export default function FinishCard({ option }: { option: Finish }) {
  return (
    <article className="flex h-full flex-col items-start">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-sm border border-walnut/10" style={{ backgroundColor: option.color }}>
        {option.image && <Image fill src={option.image} alt="" className="object-cover" sizes="(min-width: 768px) 31vw, 90vw" />}
      </div>
      <h3 className="mt-3 font-display text-xl">{option.name}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{option.text}</p>
      <SaveIdea id={option.id} label={option.name} />
    </article>
  );
}

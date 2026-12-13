import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { ProjectCategory } from '@/data/projects';

export type GuideOption = {
  title: string;
  description: string;
  links: ({ topic: string; label: string } | { href: string; label: string })[];
};

type ServiceGuideProps = {
  category: ProjectCategory;
  title: string;
  introduction: string;
  options: GuideOption[];
};

export default function ServiceGuide({ category, title, introduction, options }: ServiceGuideProps) {
  return (
    <section className="site-width pb-14 md:pb-20" aria-labelledby="guia">
      <div className="grid gap-6 border-t border-[#d8d1c8] pt-10 md:pt-14 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 id="guia" className="section-title">{title}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{introduction}</p>
        </div>
        <div>
          {options.map((option, index) => (
            <details
              key={option.title}
              open={index === 0}
              className="group border-b border-[#d8d1c8]"
            >
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold hover:text-brass md:text-xl">
                {option.title}
                <Plus className="shrink-0 text-brass motion-safe:transition-transform group-open:rotate-45" size={21} aria-hidden="true" />
              </summary>
              <p className="max-w-3xl leading-relaxed text-muted">{option.description}</p>
              <div className="mt-2 flex flex-wrap gap-x-6 pb-3">
                {option.links.map(link => (
                  <Link
                    key={link.label}
                    href={'href' in link ? link.href : `/galeria?categoria=${category}&tipo=${encodeURIComponent(link.topic)}`}
                    className="text-link"
                  >
                    {link.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Plus } from 'lucide-react';

type ServiceBenefitsProps = {
  title: string;
  description?: string;
  benefits: { title: string; description: string }[];
};

export default function ServiceBenefits({
  title,
  description,
  benefits,
}: ServiceBenefitsProps) {
  return (
    <section className="site-width pb-14 md:pb-20">
      <div className="grid gap-6 border-t border-[#d8d1c8] pt-10 md:pt-14 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="section-title">{title}</h2>
          {description && (
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              {description}
            </p>
          )}
        </div>
        <div>
          {benefits.map((benefit) => (
            <details key={benefit.title} className="group border-b border-[#d8d1c8]">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold hover:text-brass md:text-xl">
                {benefit.title}
                <Plus className="shrink-0 text-brass transition-transform group-open:rotate-45" size={21} aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-5 leading-relaxed text-muted">
                {benefit.description}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

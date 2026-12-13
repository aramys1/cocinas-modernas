import { Plus } from 'lucide-react';

export type FAQItem = {
  question: string;
  answer: string;
};

type ServiceFAQProps = {
  title: string;
  description?: string;
  faqs: FAQItem[];
};

export default function ServiceFAQ({
  title,
  description,
  faqs,
}: ServiceFAQProps) {
  return (
    <section className="site-width grid gap-7 py-14 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 className="section-title">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      <div className="divide-y divide-[#d8d1c8] border-y border-[#d8d1c8]">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-5 font-semibold hover:text-brass md:text-lg">
              {question}
              <Plus className="shrink-0 text-brass transition-transform group-open:rotate-45" size={21} aria-hidden="true" />
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-muted md:pr-10">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

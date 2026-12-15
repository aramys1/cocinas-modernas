'use client';

import { useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';

export default function ProjectDirectory({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  // Filter changes use the browser history API and keep the page mounted.
  if (params.has('ideas') || params.get('favoritos') === '1') return null;
  return (
    <section className="site-width pb-10">
      <details className="border-y border-walnut/20">
        <summary className="cursor-pointer py-5 font-display text-xl font-semibold">
          Explorar proyectos por zona
        </summary>
        <div className="pt-3 sm:columns-2 lg:columns-3">{children}</div>
      </details>
    </section>
  );
}

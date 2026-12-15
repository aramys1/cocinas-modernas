'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useDesigns, removeDesign, quoteDesign } from '@/lib/designs';
import { designPath } from '@/lib/project-designs';

export default function SavedDesigns() {
  const designs = useDesigns();
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  if (!designs.length) return null;

  return (
    <section aria-labelledby="mis-disenos" className="my-6">
      <h2 id="mis-disenos" className="font-display text-2xl font-semibold">Mis diseños</h2>
      <p className="mt-2 text-sm text-muted">Cada diseño se cotiza por separado. Ábrelo para ajustar los acabados o mostrarlo durante la visita.</p>
      <p role="status">{error}</p>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {designs.map(item => (
          <li key={item.code}>
            <Link href={designPath(item.code)} className="group block">
              <Image src={item.preview} alt="" width={480} height={300} unoptimized className="w-full rounded-sm" />
              <h3 className="mt-3 font-display text-xl font-semibold group-hover:underline">{item.name}</h3>
              <p className="mt-1 text-sm text-muted">{item.lines.slice(0, item.lines.length === 2 ? 2 : 3).join(' / ')}</p>
              <span className="text-link">Continuar editando →</span>
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a href={quoteDesign(item, window.location.origin)} target="_blank" rel="noopener noreferrer" className="button-primary text-sm">Cotizar por WhatsApp</a>
              {confirm === item.code ? (
                <div className="flex gap-3">
                  <button className="text-link" onClick={() => {
                    try { removeDesign(item.code); setError(''); setConfirm(''); }
                    catch { setError('El navegador impidió eliminar el diseño.'); }
                  }}>Confirmar eliminación</button>
                  <button className="text-link" onClick={() => setConfirm('')}>Cancelar</button>
                </div>
              ) : <button className="text-link" onClick={() => setConfirm(item.code)}>Eliminar</button>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

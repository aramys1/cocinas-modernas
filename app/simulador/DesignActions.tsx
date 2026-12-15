'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { type Design, quoteDesign, saveDesign, useDesigns } from '@/lib/designs';

export default function DesignActions({ design }: { design: Design }) {
  const [error, setError] = useState('');
  const saved = useDesigns().some(item => item.code === design.code);
  return (
    <div className="my-4 flex flex-wrap items-center gap-x-4 gap-y-1">
      <a className="button-primary text-sm" href={quoteDesign(design, window.location.origin)}
        target="_blank" rel="noopener noreferrer">
        <FaWhatsapp size={18} aria-hidden /> Cotizar diseño por WhatsApp
      </a>
      {saved ? (
        <Link href="/galeria?favoritos=1" className="text-link">
          <Heart size={17} fill="currentColor" aria-hidden /> Guardado · Ver mis diseños
        </Link>
      ) : (
        <button type="button" className="text-link" onClick={event => {
          const canvas = event.currentTarget.closest('.finish-simulator')?.querySelector('canvas');
          if (!canvas) return;
          try {
            saveDesign(design, canvas);
            setError('');
          } catch {
            setError('No se pudo guardar en este navegador. Puedes descargar la combinación como imagen.');
          }
        }}>
          <Heart size={17} aria-hidden /> Guardar diseño
        </button>
      )}
      <p role="status" className="w-full text-sm text-muted">{error || (saved
        ? 'Si haces cambios, podrás guardar otra versión.'
        : 'Tus diseños se guardan en este navegador.')}</p>
    </div>
  );
}

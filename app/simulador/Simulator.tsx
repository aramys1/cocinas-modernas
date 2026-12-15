'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import { projectPhoto } from '@/data/projects';
import type { Design } from '@/lib/designs';
import DesignActions from './DesignActions';
import Presentation from './Presentation';
import { startSimulator } from './engine';
import './simulator.css';

const reference = projectPhoto('cocina-gris-torre-lateral');

export default function Simulator() {
  const root = useRef<HTMLDivElement>(null);
  const [design, setDesign] = useState<Design>();
  const [presentation, setPresentation] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (root.current) return startSimulator(root.current, setDesign);
  }, []);

  return (
    <div ref={root} className="finish-simulator">
      <nav aria-label="Plantilla">
        <button>Cocina recta</button>
        <button>Cocina en L</button>
        <button>Clóset</button>
        <button>Clóset de dos torres</button>
      </nav>
      <div className="layout">
        <figure>
          <canvas width="1440" height="900" role="img" aria-label="Vista previa del mueble" />
          <button
            type="button"
            className="present-design"
            aria-haspopup="dialog"
            disabled={!design}
            onClick={() => setPresentation(root.current?.querySelector<HTMLCanvasElement>('figure canvas') ?? null)}
          >
            <Expand size={17} aria-hidden="true" />
            Presentar
          </button>
          <figcaption aria-live="polite" />
        </figure>
        <aside>
          <h2>¿Qué quieres cambiar?</h2>
          <div className="row" id="parts" />
          <div id="line" />
          <div id="choices" />
          {design && <DesignActions design={design} />}
          <div className="actions">
            <button id="save">Descargar combinación</button>
            <button id="reset">Restablecer</button>
          </div>
          <small>Vista orientativa. El tono varía según la pantalla y la luz. Confirma el acabado y la disponibilidad con una muestra física.</small>
          <details>
            <summary>Ver referencia real de Villa Lucre</summary>
            <Image src={reference.image} alt={reference.alt} width={680} height={383} />
            <p>Garden Oak, gris suave y cuarzo blanco bajo luz cálida.</p>
            <button id="villa">Probar estos acabados</button>
          </details>
        </aside>
      </div>
      {presentation && design && (
        <Presentation source={presentation} design={design} onClose={() => setPresentation(null)} />
      )}
    </div>
  );
}

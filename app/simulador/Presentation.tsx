import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Maximize, Minimize } from 'lucide-react';
import Modal from '@/components/Modal';
import type { Design } from '@/lib/designs';

type Props = {
  source: HTMLCanvasElement;
  design: Design;
  onClose: () => void;
};

export default function Presentation({ source, design, onClose }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [canExpand, setCanExpand] = useState(() => Boolean(document.fullscreenEnabled));

  useEffect(() => {
    const context = preview.current?.getContext('2d');
    const copyPreview = () => context?.drawImage(source, 0, 0);
    copyPreview();
    // Each canvas redraw updates the label, including when a texture finishes loading.
    const observer = new MutationObserver(copyPreview);
    observer.observe(source, { attributeFilter: ['aria-label'] });
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === stage.current);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => {
      observer.disconnect();
      document.removeEventListener('fullscreenchange', syncFullscreen);
    };
  }, [source]);

  async function toggleFullscreen() {
    try {
      if (fullscreen) await document.exitFullscreen();
      else await stage.current?.requestFullscreen();
    } catch {
      // Keep the viewport-sized dialog available when the browser blocks fullscreen.
      setCanExpand(false);
    }
  }

  return (
    <Modal label="Presentación del diseño" onClose={onClose} className="design-presentation">
      <div className="presentation-stage" ref={stage}>
        <div className="presentation-bar">
          <button type="button" onClick={onClose} data-modal-close>
            <ArrowLeft size={18} aria-hidden="true" />
            Volver a editar
          </button>
          {canExpand && (
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            >
              {fullscreen ? <Minimize aria-hidden="true" size={20} /> : <Maximize aria-hidden="true" size={20} />}
              <span className="hidden sm:inline">{fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}</span>
            </button>
          )}
        </div>
        <canvas
          ref={preview}
          width={source.width}
          height={source.height}
          role="img"
          aria-label={design.name}
        />
        <ul aria-label="Acabados de la combinación">
          {design.lines.map(line => <li key={line}>{line}</li>)}
        </ul>
      </div>
    </Modal>
  );
}

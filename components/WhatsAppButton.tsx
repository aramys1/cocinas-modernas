import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '@/lib/site-config';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hola, quisiera cotizar un trabajo de ebanistería.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="hidden size-11 shrink-0 items-center justify-center transition-colors hover:text-gold active:text-gold min-[390px]:flex"
    >
      <FaWhatsapp size={23} aria-hidden="true" />
    </a>
  );
}

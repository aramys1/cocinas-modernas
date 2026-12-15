'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Images,
  LayoutGrid,
  DoorOpen,
  Monitor,
  PaintRoller, SwatchBook,
  Bath, Building2, BriefcaseBusiness, Palette, Users, Heart, ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import Modal from './Modal';
import WhatsAppButton from './WhatsAppButton';
import { siteConfig, whatsappLink } from '@/lib/site-config';

const links = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Galería', href: '/galeria', icon: Images },
  { name: 'Cocinas', href: '/cocinas', icon: LayoutGrid },
  { name: 'Clósets', href: '/closets', icon: DoorOpen },
  { name: 'Centros de TV', href: '/centros-de-tv', icon: Monitor },
  { name: 'Remodelaciones', href: '/remodelaciones', icon: PaintRoller },
  { name: 'Muebles de baño', href: '/muebles-de-bano', icon: Bath },
  { name: 'Mobiliario comercial', href: '/mobiliario-comercial', icon: Building2 },
  { name: 'Muebles de oficina', href: '/muebles-de-oficina', icon: BriefcaseBusiness },
  { name: 'Materiales', href: '/materiales', icon: Palette },
  { name: 'Simulador', href: '/simulador', icon: SwatchBook },
  { name: 'Nosotros', href: '/nosotros', icon: Users },
  { name: 'Favoritos', href: '/galeria?favoritos=1', icon: Heart },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  const focusQuote = useRef(false);
  const pathname = usePathname();
  const quoteHref = pathname !== '/simulador' && links.some(({ href }) => href === pathname)
    ? '#cotizar'
    : '/#cotizar';

  useEffect(() => {
    // Wait until the modal has restored focus to the menu button.
    if (!isOpen && focusQuote.current) {
      focusQuote.current = false;
      document.getElementById('cotizar')?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const closeDesktop = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener('change', closeDesktop);
    return () => media.removeEventListener('change', closeDesktop);
  }, []);

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="site-nav fixed inset-x-0 top-0 z-50 bg-[#211e1b] text-white"
      >
        <div className="mx-auto flex min-h-16 max-w-[1584px] items-center gap-1 px-3 min-[390px]:px-2 min-[420px]:px-5 sm:gap-4 sm:px-6 md:min-h-[72px] md:px-12">
          <Link
            href="/"
            className="mr-auto font-display text-[clamp(.72rem,3.5vw,.875rem)] font-bold uppercase tracking-[0.12em] md:text-base"
          >
            {siteConfig.name}
          </Link>
          <div className="hidden items-center gap-3 text-sm font-medium lg:flex xl:gap-6">
            {links.slice(0, 2).map(({ name, href }) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
                className="py-3 hover:text-gold aria-[current=page]:text-gold">{name}</Link>
            ))}
            <details ref={menu} className="group relative"
              onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
              onKeyDown={e => {
                if (e.key === 'Escape') {
                  e.currentTarget.open = false;
                  e.currentTarget.querySelector('summary')?.focus();
                }
              }}>
              <summary className="flex min-h-11 list-none items-center gap-2 hover:text-gold">Servicios <ChevronDown aria-hidden="true" size={16} className="group-open:rotate-180" /></summary>
              <div className="absolute left-0 top-full flex min-w-60 flex-col rounded-sm bg-walnut px-5 py-3 shadow-lg">
                {links.slice(2, 9).map(({ name, href }) => (
                  <Link href={href} key={href} onClick={() => { if (menu.current) menu.current.open = false; }}
                    className="py-3 hover:text-gold aria-[current=page]:text-gold" aria-current={pathname === href ? 'page' : undefined}>
                    {name}
                  </Link>
                ))}
              </div>
            </details>
            {links.slice(9).map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className="whitespace-nowrap py-3 underline-offset-8 transition-colors hover:text-gold aria-[current=page]:text-gold aria-[current=page]:underline"
              >
                {name}
              </Link>
            ))}
          </div>
          <WhatsAppButton />
          <a
            href={quoteHref}
            className="inline-flex min-h-11 items-center rounded-md bg-gold px-3 text-sm font-bold text-walnut transition-colors hover:bg-paper active:bg-white sm:px-5"
          >
            Cotizar
          </a>
          <button
            type="button"
            aria-label="Abrir menú"
            aria-expanded={isOpen}
            aria-controls={isOpen ? 'menu-movil' : undefined}
            onClick={() => setIsOpen(true)}
            className="flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
          >
            <Menu size={27} />
          </button>
        </div>
      </nav>
      {isOpen && (
        <Modal
          label="Menú de navegación"
          onClose={() => setIsOpen(false)}
          className="mobile-menu"
        >
          <div
            id="menu-movil"
            className="ml-auto flex min-h-full w-[88%] max-w-[380px] flex-col border-l border-white/10 bg-[#211e1b] p-6 text-white sm:p-8"
          >
            <div className="mb-6 flex justify-end">
              <button
                type="button"
                data-modal-close
                aria-label="Cerrar menú"
                onClick={() => setIsOpen(false)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <X size={32} />
              </button>
            </div>
            <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
              {links.map(({ name, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-11 items-center gap-4 py-2 text-lg text-white/90 hover:text-gold aria-[current=page]:text-gold aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                >
                  <Icon size={22} strokeWidth={1.5} />
                  {name}
                </Link>
              ))}
              <Link
                href={quoteHref}
                onNavigate={() => {
                  focusQuote.current = true;
                  setIsOpen(false);
                }}
                className="button-gold mt-3"
              >
                Solicitar cotización
              </Link>
            </nav>
            <div className="my-6 border-t border-white/10" />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B37A]">
              Contáctanos
            </p>
            <div className="flex flex-col gap-2">
              {[
                {
                  label: 'Instagram',
                  url: siteConfig.social.instagram,
                  icon: FaInstagram,
                },
                {
                  label: 'Facebook',
                  url: siteConfig.social.facebook,
                  icon: FaFacebookF,
                },
                {
                  label: 'WhatsApp',
                  url: whatsappLink('Hola, quisiera cotizar un proyecto.'),
                  icon: FaWhatsapp,
                },
              ].map(({ label, url, icon: Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-4 text-white/80 hover:text-[#D9B37A]"
                >
                  <Icon size={20} />
                  {label}
                </a>
              ))}
            </div>
            <p className="mt-auto pt-8 text-xs leading-relaxed text-white/65">
              {siteConfig.location}
              <br />
              {siteConfig.serviceArea}
            </p>
          </div>
        </Modal>
      )}
    </>
  );
}

import Link from 'next/link';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { areas, siteConfig } from '@/lib/site-config';
import { projectCategories } from '@/data/projects';

export default function Footer() {
  return (
    <footer className="bg-[#211e1b] text-white">
      <div className="site-width py-12 md:pt-16">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="mb-4 font-display text-xl font-bold uppercase tracking-wider">
              {siteConfig.name}
            </p>
            <p className="leading-relaxed text-white/75">
              Diseño, fabricación e instalación de muebles a medida en todo
              Panamá.
            </p>
            <div className="mt-4 flex flex-col items-start">
              <Link className="py-3 hover:text-gold" href="/nosotros">Nosotros</Link>
              <Link className="py-3 hover:text-gold" href="/materiales">Materiales y acabados</Link>
              <Link className="py-3 hover:text-gold" href="/galeria?favoritos=1">Mis favoritos</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold">
              Contacto
            </h2>
            <div className="space-y-1 text-gray-300">
              <a
                href={siteConfig.phoneHref}
                className="flex min-h-11 w-fit items-center gap-3 hover:text-gold"
              >
                <Phone size={18} className="shrink-0" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-fit items-center gap-3 hover:text-gold"
              >
                <MessageCircle size={18} className="shrink-0" />
                Escribir por WhatsApp
              </a>
              <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0" />
                <span>
                  {siteConfig.location}
                  <br />
                  <span className="text-sm">{siteConfig.serviceArea}</span>
                </span>
              </p>
            </div>
          </div>
          <nav aria-label="Servicios">
            <h2 className="mb-3 text-xl font-semibold">
              Servicios
            </h2>
            <div className="flex flex-col text-gray-300">
              <Link href="/muebles-a-medida" className="inline-flex min-h-11 w-fit items-center hover:text-gold">Muebles a medida</Link>
              {Object.entries({...projectCategories, 'muebles-de-bano': 'Muebles de baño', 'mobiliario-comercial': 'Mobiliario comercial', 'muebles-de-oficina': 'Muebles de oficina'}).map(([slug, label]) => (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="inline-flex min-h-11 w-fit items-center hover:text-[#D9B37A]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
          <div>
            <h2 className="mb-3 text-xl font-semibold">
              Síguenos
            </h2>
            <div className="flex gap-4">
              {[
                {
                  label: 'Instagram',
                  href: siteConfig.social.instagram,
                  icon: FaInstagram,
                },
                {
                  label: 'Facebook',
                  href: siteConfig.social.facebook,
                  icon: FaFacebookF,
                },
                {
                  label: 'WhatsApp',
                  href: siteConfig.whatsapp,
                  icon: FaWhatsapp,
                },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#D9B37A] hover:text-black"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
        <nav aria-label="Proyectos por zona" className="mt-8 flex flex-wrap items-center gap-x-6 border-t border-white/10 pt-5 text-sm">
          <span className="font-semibold">Proyectos por zona</span>
          {areas.map(area => (
            <Link key={area.slug} href={'/muebles-a-medida/' + area.slug} className="inline-flex min-h-11 items-center text-gray-300 hover:text-gold">{area.name}</Link>
          ))}
        </nav>
        <p className="mt-4 text-center text-sm text-white/75">
          © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}

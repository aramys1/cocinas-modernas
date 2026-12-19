import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { whatsappLink } from '@/lib/site-config';

const pairSizes =
  '(min-width: 1584px) 420px, (min-width: 1024px) 28vw, (min-width: 768px) calc(50vw - 54px), calc(50vw - 28px)';

type HeroCopy = {
  title: string;
  description: string;
  whatsappMessage?: string;
};

export type HeroPhotos = {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  companion?: { image: string; alt: string };
};

export function HeroLayout({
  title,
  description,
  whatsappMessage,
  children,
}: HeroCopy & { children: ReactNode }) {
  return (
    <section
      aria-labelledby="inicio-titulo"
      className="bg-paper pb-6 pt-24 md:pb-9 md:pt-28"
    >
      <div className="site-width grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-12">
        <div className="hero-copy min-w-0 lg:py-6">
          <h1 id="inicio-titulo" className="page-title max-w-xl">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#4d4943] sm:text-lg lg:mt-6">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-8">
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              Cotizar por WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#cotizar" className="text-link">
              Usar formulario
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}

export function HeroImages({
  image, imageAlt, imagePosition, companion, preload = false, sizes,
}: HeroPhotos & { preload?: boolean; sizes?: string }) {
  return (
    <div className={companion ? 'grid h-full grid-cols-2 gap-2 md:gap-3' : 'h-full'}>
      <div className="relative h-full overflow-hidden rounded-sm bg-[#ded6cb]">
        <Image
          src={image}
          alt={imageAlt}
          quality={85}
          fill
          style={{ objectPosition: imagePosition }}
          preload={preload}
          loading={preload ? undefined : 'eager'}
          sizes={companion ? pairSizes : sizes ?? '(min-width: 1584px) 850px, (min-width: 1024px) calc(59vw - 84.96px), (min-width: 768px) calc(100vw - 96px), (min-width: 384px) calc(100vw - 48px), calc(100vw - 40px)'}
          className="object-cover"
        />
      </div>
      {companion && (
        <div className="relative overflow-hidden rounded-sm bg-[#ded6cb]">
          <Image
            src={companion.image}
            alt={companion.alt}
            quality={85}
            fill
            loading="eager"
            sizes={pairSizes}
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}

export default function ServiceHero({
  title, description, whatsappMessage, projectsHref, projectsLabel, ...photos
}: HeroCopy & HeroPhotos & { projectsHref: string; projectsLabel: string }) {
  return (
    <HeroLayout title={title} description={description} whatsappMessage={whatsappMessage}>
      <figure>
        <div className={photos.companion ? 'aspect-[4/3]' : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]'}>
          <HeroImages {...photos} preload />
        </div>
        <figcaption className="mt-1">
          <Link
            href={projectsHref}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#42342a] underline-offset-4 hover:underline"
          >
            {projectsLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </figcaption>
      </figure>
    </HeroLayout>
  );
}

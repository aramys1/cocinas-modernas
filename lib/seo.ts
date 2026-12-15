import type { Metadata } from 'next';
import { absoluteUrl, isPublicSite, siteConfig } from './site-config';

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = '/cocina-gris-hero.png',
  imageAlt = title,
): Metadata {
  const branded = `${title} | ${siteConfig.name}`;
  // Keep the full project and location visible before adding optional branding.
  const fullTitle = title.startsWith(siteConfig.name) || branded.length > 65 ? title : branded;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    robots: isPublicSite
      ? { index: true, follow: true, 'max-image-preview': 'large' }
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      locale: 'es_PA',
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl(image), alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: absoluteUrl(image), alt: imageAlt }],
    },
  };
}

export const organization = {
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: siteConfig.name,
  url: absoluteUrl('/'),
  telephone: siteConfig.phone,
  areaServed: { '@type': 'Country', name: 'Panamá' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Cotizaciones',
    telephone: siteConfig.phone,
    url: siteConfig.whatsapp,
    availableLanguage: 'es',
  },
  // Only stable public profiles identify the business. Omit temporary share links.
  sameAs: Object.values(siteConfig.social)
    .map(url => new URL(url))
    .filter(url => !url.pathname.startsWith('/share/'))
    .map(url => url.origin + url.pathname),
};

export function serviceSchema(
  name: string,
  description: string,
  path: string,
  faqs: { question: string; answer: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': absoluteUrl(`${path}#service`),
        name,
        serviceType: name,
        description,
        url: absoluteUrl(path),
        areaServed: organization.areaServed,
        provider: { '@id': organization['@id'] },
      },
      {
        '@type': 'FAQPage',
        '@id': absoluteUrl(`${path}#faq`),
        about: { '@id': absoluteUrl(`${path}#service`) },
        inLanguage: 'es-PA',
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { publishedProjects, type Project } from '@/data/projects';
import type { contactProjectTypes } from '@/lib/contact';
import { pageMetadata, serviceSchema } from '@/lib/seo';
import Cotizar from './Cotizar';
import JsonLd from './JsonLd';
import ServiceBenefits from './ServiceBenefits';
import ServiceFAQ, { type FAQItem } from './ServiceFAQ';
import ServiceHero from './ServiceHero';
import ServiceProjects from './ServiceProjects';

type Photo = Pick<Project, 'image' | 'alt' | 'position'>;

export type FurnitureServiceData = {
  path: string;
  title: string;
  description: string;
  cover: Photo;
  companion?: Photo;
  topic: 'Baños' | 'Comercial' | 'Oficinas';
  projectsTitle: string;
  planningTitle: string;
  planning: string;
  benefits: { title: string; description: string }[];
  faqTitle: string;
  faqs: FAQItem[];
  related: { href: string; label: string }[];
  whatsapp: string;
  defaultProject: (typeof contactProjectTypes)[number];
};

export function furnitureMetadata({ title, description, path, cover }: FurnitureServiceData) {
  return pageMetadata(title, description, path, cover.image, cover.alt);
}

export default function FurnitureService({ service }: { service: FurnitureServiceData }) {
  const { title, description, path, cover, companion, topic, faqs } = service;
  const projects = publishedProjects.filter(project =>
    project.category === 'remodelaciones' && project.topics?.includes(topic) &&
    project.image !== cover.image && project.image !== companion?.image,
  ).slice(0, 2);
  const galleryHref = `/galeria?categoria=remodelaciones&tipo=${encodeURIComponent(topic)}`;

  return (
    <main id="contenido" tabIndex={-1}>
      <JsonLd data={serviceSchema(title, description, path, faqs)} />
      <ServiceHero
        title={title}
        description={description}
        image={cover.image}
        imageAlt={cover.alt}
        imagePosition={cover.position}
        companion={companion}
        whatsappMessage={service.whatsapp}
        projectsHref="#proyectos"
        projectsLabel={service.projectsTitle}
      />
      <ServiceProjects title={service.projectsTitle} projects={projects} galleryHref={galleryHref} />
      <ServiceBenefits
        title={service.planningTitle}
        description={service.planning}
        benefits={service.benefits}
      />
      <div className="bg-paper">
        <ServiceFAQ title={service.faqTitle} faqs={faqs} />
      </div>
      <nav aria-label="Servicios relacionados" className="site-width flex flex-wrap gap-x-8 gap-y-1 py-6">
        {service.related.map(({ href, label }) => (
          <Link key={href} href={href} className="text-link">
            {label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <Cotizar defaultProject={service.defaultProject} />
    </main>
  );
}

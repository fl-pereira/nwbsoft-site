import { ArrowRight, Compass, Headset, Lock, Network, ShieldCheck, Workflow } from 'lucide-react';
import { servicesContent, type ServiceArea } from '../content/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Services.css';

function ServiceIcon({ icon }: { icon: ServiceArea['icon'] }) {
  switch (icon) {
    case 'headset':
      return <Headset size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'network':
      return <Network size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'lock':
      return <Lock size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'compass':
      return <Compass size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={20} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function Services() {
  const { ref, revealState } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="servicos" className="services" aria-labelledby="services-heading">
      <div className="container" ref={ref} data-reveal={revealState}>
        <div className="services__header">
          <p className="section-eyebrow">{servicesContent.eyebrow}</p>
          <h2 id="services-heading" className="services__title">
            {servicesContent.title}
          </h2>
          <div className="section-accent services__accent" aria-hidden="true" />
          <p className="services__subtitle">{servicesContent.subtitle}</p>
        </div>

        <ul className="services__grid">
          {servicesContent.areas.map((area) => (
            <li key={area.id} className="services__grid-item">
              <article className="service-card">
                <div className="service-card__icon">
                  <ServiceIcon icon={area.icon} />
                </div>
                <h3 className="service-card__title">{area.title}</h3>
                <p className="service-card__desc">{area.description}</p>
              </article>
            </li>
          ))}
        </ul>

        <a className="services__cta" href={servicesContent.cta.href}>
          {servicesContent.cta.label}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

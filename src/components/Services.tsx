import { ArrowUpRight, Plus } from 'lucide-react';
import { servicesContent } from '../content/siteContent';
import './Services.css';

export function Services() {
  const { title, subtitle, areas, cta } = servicesContent;
  return (
    <section id="servicos" className="services" aria-labelledby="services-title">
      <div className="container services__grid">
        <div>
          <h2 id="services-title">{title}</h2>
          <p>{subtitle}</p>
          <a href={cta.href}>
            {cta.label} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="services__list">
          {areas.map((area) => (
            <article key={area.id}>
              <details>
                <summary>
                  <h3>{area.title}</h3>
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{area.description}</p>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

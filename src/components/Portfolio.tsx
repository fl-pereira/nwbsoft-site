import { ArrowRight } from 'lucide-react';
import { portfolioContent } from '../content/siteContent';
import { productPath } from '../content/productPages';
import './Portfolio.css';

export function Portfolio() {
  return (
    <section className="portfolio container" id="familia-izi" aria-labelledby="portfolio-title">
      <div className="portfolio__intro">
        <h2 id="portfolio-title">{portfolioContent.title}</h2>
        <p>{portfolioContent.subtitle}</p>
      </div>
      {portfolioContent.products.map(({ id, name, category, description }) => (
        <article key={id}>
          <a className="product-link" href={productPath(id)}>
            <h3>{name}</h3>
            <div>
              <strong>{category}</strong>
              <p>{description}</p>
            </div>
            <ArrowRight aria-hidden="true" size={23} strokeWidth={1.65} />
          </a>
        </article>
      ))}
      <p className="portfolio__notice">{portfolioContent.availabilityNotice}</p>
    </section>
  );
}

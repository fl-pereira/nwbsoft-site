import { BarChart3, BookOpen, Clock, FileText, Headphones, Store } from 'lucide-react';
import { portfolioContent, type PortfolioProduct } from '../content/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Portfolio.css';

function ProductIcon({ icon }: { icon: PortfolioProduct['icon'] }) {
  switch (icon) {
    case 'clock':
      return <Clock size={21} strokeWidth={1.6} aria-hidden="true" />;
    case 'file-text':
      return <FileText size={21} strokeWidth={1.6} aria-hidden="true" />;
    case 'headphones':
      return <Headphones size={21} strokeWidth={1.6} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen size={21} strokeWidth={1.6} aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 size={21} strokeWidth={1.6} aria-hidden="true" />;
    case 'store':
      return <Store size={21} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function Portfolio() {
  const { ref, revealState } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="familia-izi" className="portfolio" aria-labelledby="portfolio-heading">
      <div className="container" ref={ref} data-reveal={revealState}>
        <div className="portfolio__header">
          <p className="section-eyebrow">{portfolioContent.eyebrow}</p>
          <h2 id="portfolio-heading" className="portfolio__title">
            {portfolioContent.title}
          </h2>
          <div className="section-accent portfolio__accent" aria-hidden="true" />
          <p className="portfolio__subtitle">{portfolioContent.subtitle}</p>
        </div>

        <ul className="portfolio__grid">
          {portfolioContent.products.map((product) => (
            <li key={product.id} className="portfolio__grid-item">
              <article className="portfolio-card">
                <div className="portfolio-card__icon">
                  <ProductIcon icon={product.icon} />
                </div>
                <h3 className="portfolio-card__title">{product.name}</h3>
                <p className="portfolio-card__category">{product.category}</p>
                <p className="portfolio-card__desc">{product.description}</p>
              </article>
            </li>
          ))}
        </ul>

        <p className="portfolio__notice">{portfolioContent.availabilityNotice}</p>
      </div>
    </section>
  );
}

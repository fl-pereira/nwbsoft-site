import { ArrowRight } from 'lucide-react';
import brandDark from '../assets/brand/nwbsoft-fundo-escuro.svg';
import { heroContent } from '../content/siteContent';
import './Hero.css';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-heading" className="hero__title">
            {heroContent.headlineLines[0]}
            <br />
            {heroContent.headlineLines[1]}
          </h1>

          <p className="hero__subtitle">{heroContent.subtitle}</p>

          <a href={heroContent.ctaHref} className="hero__cta">
            <span>{heroContent.ctaLabel}</span>
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div className="hero__visual">
          <div className="hero__shape" aria-hidden="true" />

          <div className="hero-glass-card">
            <img
              className="hero-glass-card__brand"
              src={brandDark}
              alt={heroContent.glassCard.eyebrow}
              width={1172}
              height={232}
            />
            <p className="hero-glass-card__title">{heroContent.glassCard.title}</p>
            <p className="hero-glass-card__copy">{heroContent.glassCard.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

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
          <svg className="hero__shape" viewBox="0 0 540 510" aria-hidden="true" fill="none">
            {Array.from({ length: 23 }, (_, i) => (
              <path
                key={i}
                transform={`translate(${4 * i} ${4 * i}) scale(1.35)`}
                d="M0 0H82L320 262V300H232L90 143.68V300H0Z M222 0H320V244L222 136.12Z"
                stroke="currentColor"
                strokeOpacity={0.24 + i * 0.019}
                strokeWidth=".75"
              />
            ))}
          </svg>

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

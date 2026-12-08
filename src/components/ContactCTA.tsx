import { ArrowRight } from 'lucide-react';
import { contactCtaContent } from '../content/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './ContactCTA.css';

export function ContactCTA() {
  const { ref, revealState } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="contato" className="contact-cta" aria-labelledby="contact-cta-heading">
      <div className="container">
        <div className="contact-cta__banner" ref={ref} data-reveal={revealState}>
          <div className="contact-cta__copy">
            <h2 id="contact-cta-heading" className="contact-cta__title">
              {contactCtaContent.title}
            </h2>
            <p className="contact-cta__desc">{contactCtaContent.description}</p>
          </div>

          <div className="contact-cta__action">
            <button
              type="button"
              className="contact-cta__btn"
              aria-disabled="true"
              aria-describedby="contact-cta-status"
              title={contactCtaContent.statusMessage}
              onClick={(event) => event.preventDefault()}
            >
              <span>{contactCtaContent.ctaLabel}</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span id="contact-cta-status" className="sr-only">
              {contactCtaContent.statusMessage}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

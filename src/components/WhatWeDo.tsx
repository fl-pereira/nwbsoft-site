import { Layers, Monitor } from 'lucide-react';
import { whatWeDoContent, type WhatWeDoPillar } from '../content/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './WhatWeDo.css';

function PillarIcon({ icon }: { icon: WhatWeDoPillar['icon'] }) {
  switch (icon) {
    case 'monitor':
      return <Monitor size={22} strokeWidth={1.6} aria-hidden="true" />;
    case 'layers':
      return <Layers size={22} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function WhatWeDo() {
  const { ref, revealState } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="visao-geral" className="what-we-do" aria-labelledby="what-we-do-heading">
      <div className="container what-we-do__grid" ref={ref} data-reveal={revealState}>
        <div className="what-we-do__intro">
          <h2 id="what-we-do-heading" className="what-we-do__title">
            {whatWeDoContent.title}
          </h2>
          <div className="section-accent what-we-do__accent" aria-hidden="true" />
        </div>

        <div className="what-we-do__divider" aria-hidden="true" />

        <div className="what-we-do__pillars">
          {whatWeDoContent.pillars.map((pillar) => (
            <div key={pillar.id} id={pillar.id} className="what-we-do__item">
              <div className="what-we-do__icon">
                <PillarIcon icon={pillar.icon} />
              </div>
              <div className="what-we-do__copy">
                <h3 className="what-we-do__item-title">{pillar.title}</h3>
                <p className="what-we-do__item-desc">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

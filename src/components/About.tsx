import { LineChart, Server, Workflow } from 'lucide-react';
import { aboutContent, type AboutPillar } from '../content/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './About.css';

function AboutIcon({ icon }: { icon: AboutPillar['icon'] }) {
  switch (icon) {
    case 'server':
      return <Server size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={20} strokeWidth={1.6} aria-hidden="true" />;
    case 'line-chart':
      return <LineChart size={20} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function About() {
  const { ref, revealState } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="sobre" className="about" aria-labelledby="about-heading">
      <div className="container" ref={ref} data-reveal={revealState}>
        <div className="about__intro-block">
          <p className="section-eyebrow">{aboutContent.eyebrow}</p>
          <h2 id="about-heading" className="about__title">
            {aboutContent.title}
          </h2>
          <div className="section-accent about__accent" aria-hidden="true" />
          <p className="about__intro">{aboutContent.intro}</p>
        </div>

        <div className="about__pillars-section">
          <h3 className="about__pillars-heading">{aboutContent.pillarsHeading}</h3>

          <div className="about__pillars-grid">
            {aboutContent.pillars.map((pillar) => (
              <div key={pillar.id} className="about__pillar">
                <div className="about__pillar-icon">
                  <AboutIcon icon={pillar.icon} />
                </div>
                <h4 className="about__pillar-title">{pillar.title}</h4>
                <p className="about__pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

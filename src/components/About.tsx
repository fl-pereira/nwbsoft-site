import { aboutContent } from '../content/siteContent';
import './About.css';

export function About() {
  return (
    <section id="sobre" className="container history" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">{aboutContent.title}</h2>
        <p>{aboutContent.intro}</p>
      </div>
      <div>
        <h3 className="sr-only">{aboutContent.pillarsHeading}</h3>
        {aboutContent.pillars.map((item) => (
          <div className="history__item" key={item.id}>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

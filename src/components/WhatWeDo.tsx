import { ArrowDownRight } from 'lucide-react';
import { whatWeDoContent } from '../content/siteContent';
import './WhatWeDo.css';

export function WhatWeDo() {
  return (
    <section id="solucoes" className="directions" aria-labelledby="directions-title">
      <h2 id="directions-title" className="sr-only">
        {whatWeDoContent.title}
      </h2>
      <div className="container directions__pair">
        {whatWeDoContent.pillars.map(({ id, title, description, href }) => (
          <a key={id} id={id} href={href}>
            <h3>
              {title} <ArrowDownRight size={23} strokeWidth={1.7} aria-hidden="true" />
            </h3>
            <p>{description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

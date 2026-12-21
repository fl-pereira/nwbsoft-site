import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { portfolioContent, type PortfolioProduct } from '../content/siteContent';
import { productPages, productPath } from '../content/productPages';
import './ProductPage.css';

export function ProductPage({ product }: { product: PortfolioProduct }) {
  const { title, intro, steps, example, screenshot } = productPages[product.id];
  const products = portfolioContent.products;
  const next = products[(products.indexOf(product) + 1) % products.length];
  return (
    <>
      <section className="product" aria-labelledby="product-name">
        <div className="container product__layout">
          <div>
            <a href="/#familia-izi" className="product__back">
              <ArrowLeft size={18} aria-hidden="true" /> Família izi
            </a>
            <h1 id="product-name">{product.name}</h1>
            <p className="product__lead">{title}</p>
            <p className="product__description">{intro}</p>
            <a className="product__jump" href="#fluxo">
              Conheça a proposta <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          {screenshot ? (
            <figure className="capture">
              <img
                src={screenshot.src}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
              />
              <figcaption>{screenshot.caption}</figcaption>
            </figure>
          ) : (
            <figure className={`example example--${product.id}`}>
              <div className="example__paper">
                <div className="example__name">{example.heading}</div>
                {product.id === 'izirp' && (
                  <div className="example__shift" aria-hidden="true">
                    <span>08h</span>
                    <span>12h</span>
                    <span>13h</span>
                    <span>17h</span>
                  </div>
                )}
                <dl>
                  {example.rows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  <div className="example__result">
                    <dt>{example.result[0]}</dt>
                    <dd>{example.result[1]}</dd>
                  </div>
                </dl>
              </div>
              <figcaption>Exemplo ilustrativo com dados fictícios</figcaption>
            </figure>
          )}
        </div>
      </section>
      <section className="container flow" id="fluxo" aria-labelledby="flow-title">
        <div>
          <h2 id="flow-title">Como o {product.name} pode ajudar</h2>
          <p className="flow__notice">
            Produto em {product.id === 'izibook' ? 'planejamento' : 'desenvolvimento'}. A
            disponibilidade comercial será anunciada pela NWBSOFT.
          </p>
        </div>
        <ol>
          {steps.map(([step, body]) => (
            <li key={step}>
              <h3>{step}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <nav className="container siblings" aria-label="Navegação entre produtos">
        <a href="/#familia-izi">
          <ArrowLeft size={18} aria-hidden="true" /> Todos os produtos
        </a>
        <a href={productPath(next.id)}>
          {next.name} <ArrowRight size={18} aria-hidden="true" />
        </a>
      </nav>
    </>
  );
}

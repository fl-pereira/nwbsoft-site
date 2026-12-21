import { About } from './components/About';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { WhatWeDo } from './components/WhatWeDo';
import { ProductPage } from './components/ProductPage';
import { productAt } from './content/productPages';
import './App.css';
export { productPages, productPath } from './content/productPages';
export { portfolioContent } from './content/siteContent';

export function App({ path = '/' }: { path?: string }) {
  const product = productAt(path);
  const home = product ? '/' : '';
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header home={home} />

      <main id="main-content" className="site-main" tabIndex={-1}>
        {product ? (
          <ProductPage product={product} />
        ) : (
          <>
            <Hero />
            <WhatWeDo />
            <Portfolio />
            <Services />
            <About />
          </>
        )}
        <ContactCTA />
      </main>

      <Footer home={home} />
    </div>
  );
}

export default App;

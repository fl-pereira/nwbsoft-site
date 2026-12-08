import { About } from './components/About';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { WhatWeDo } from './components/WhatWeDo';
import './App.css';

export function App() {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="main-content" className="site-main" tabIndex={-1}>
        <Hero />
        <WhatWeDo />
        <Portfolio />
        <Services />
        <About />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;

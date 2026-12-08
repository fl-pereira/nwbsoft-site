import { Header } from './components/Header';
import { Hero } from './components/Hero';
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
      </main>
    </div>
  );
}

export default App;

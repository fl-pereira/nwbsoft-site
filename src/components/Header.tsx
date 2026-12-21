import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import brandLight from '../assets/brand/nwbsoft-fundo-claro.svg';
import { headerActions, navLinks, siteBrand } from '../content/siteContent';
import './Header.css';

export function Header({ home = '' }: { home?: string }) {
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  const visibleActions = headerActions.filter((action) => action.visible);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href={home + siteBrand.homeHref}
          className="site-header__brand"
          onClick={handleCloseMenu}
        >
          <img src={brandLight} alt={siteBrand.name} width={1172} height={232} />
        </a>

        <div className="site-header__desktop">
          <nav className="site-header__nav" aria-label="Navegação principal">
            <ul className="site-header__nav-list">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={home + item.href} className="site-header__nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="site-header__divider" aria-hidden="true" />

          <div className="site-header__actions">
            {visibleActions.map((action) =>
              action.available && action.href ? (
                <a
                  key={action.id}
                  href={action.href}
                  className={`site-header__btn site-header__btn--${action.variant}`}
                >
                  {action.label}
                </a>
              ) : (
                <button
                  key={action.id}
                  type="button"
                  className={`site-header__btn site-header__btn--${action.variant}`}
                  aria-disabled="true"
                  title={action.statusMessage}
                  onClick={(event) => event.preventDefault()}
                >
                  {action.label}
                </button>
              ),
            )}
          </div>
        </div>

        <button
          type="button"
          ref={toggle}
          className="site-header__menu-toggle"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div id="mobile-navigation" className="site-header__mobile-panel">
          <div className="container site-header__mobile-inner">
            <nav aria-label="Navegação mobile">
              <ul className="site-header__mobile-nav">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={home + item.href}
                      className="site-header__mobile-link"
                      onClick={handleCloseMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-header__mobile-actions">
              {visibleActions.map((action) =>
                action.available && action.href ? (
                  <a
                    key={action.id}
                    href={action.href}
                    className={`site-header__btn site-header__btn--${action.variant} site-header__btn--mobile`}
                    onClick={handleCloseMenu}
                  >
                    {action.label}
                  </a>
                ) : (
                  <button
                    key={action.id}
                    type="button"
                    className={`site-header__btn site-header__btn--${action.variant} site-header__btn--mobile`}
                    aria-disabled="true"
                    title={action.statusMessage}
                    onClick={(event) => event.preventDefault()}
                  >
                    {action.label}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

import brandLight from '../assets/brand/nwbsoft-fundo-claro.svg';
import { footerContent, siteBrand } from '../content/siteContent';
import './Footer.css';

export function Footer({ home = '' }: { home?: string }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <a href={home + siteBrand.homeHref} className="site-footer__brand">
              <img src={brandLight} alt={siteBrand.name} width={1172} height={232} />
            </a>
            <p className="site-footer__tagline">{footerContent.tagline}</p>
          </div>

          <div className="site-footer__divider" aria-hidden="true" />

          <div className="site-footer__columns">
            {footerContent.columns.map((column) => (
              <div key={column.heading} className="site-footer__column">
                <h2 className="site-footer__col-heading">{column.heading}</h2>
                <ul className="site-footer__link-list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={home + link.href} className="site-footer__link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © <span suppressHydrationWarning>{currentYear}</span> {footerContent.rightsText}
          </p>
          <a className="site-footer__privacy" href="/privacidade/">
            Privacidade e cookies
          </a>
        </div>
      </div>
    </footer>
  );
}

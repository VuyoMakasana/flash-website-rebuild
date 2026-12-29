import { Link } from 'react-router-dom';
import { SOCIAL } from '../config/social';
import { IconInstagram, IconFacebook, IconTikTok, IconLinkedIn } from '../components/socialIcons';
import './Footer.css';

const SOCIAL_ICONS = {
  instagram: IconInstagram,
  facebook: IconFacebook,
  tiktok: IconTikTok,
  linkedin: IconLinkedIn,
};

const COMPANY = [
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' },
  { to: '/press', label: 'Press' },
  { to: '/investors', label: 'Investors' },
  { to: '/contact', label: 'Contact' },
];

const PRODUCT = [
  { to: '/download', label: 'Get the App' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/stores', label: 'Sell on Flash' },
  { to: '/drivers', label: 'Drive with Flash' },
  { to: '/faq', label: 'FAQ' },
];

const LEGAL = [
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
  { to: '/cookies', label: 'Cookies' },
  { to: '/security', label: 'Security' },
  { to: '/accessibility', label: 'Accessibility' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div>
            <Link to="/" className="footer__wordmark" aria-label="FLASH home">
              <picture>
                <source srcSet="/brand/flash-logo-full.webp" type="image/webp" />
                <img
                  src="/brand/flash-logo-full.png"
                  alt="FLASH. Fashion. Fast."
                  width="878"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </Link>
            <p className="footer__location">
              Gqeberha, Port Elizabeth<br />South Africa<br />Now on iPhone (beta)
            </p>
          </div>

          <nav className="footer__nav" aria-label="Company">
            <span className="footer__nav-heading">Company</span>
            {COMPANY.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>

          <nav className="footer__nav" aria-label="Product">
            <span className="footer__nav-heading">Flash</span>
            {PRODUCT.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>

          <nav className="footer__legal" aria-label="Legal">
            <span className="footer__nav-heading">Legal</span>
            {LEGAL.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} FLASH. All rights reserved.</span>

          <ul className="footer__social" aria-label="Flash on social media">
            {SOCIAL.map(({ key, label, url }) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label={`Flash on ${label} (opens in a new tab)`}
                    title={label}
                  >
                    <Icon className="footer__social-icon" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import './Footer.css';

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '#home' },
    { label: 'Competitions', href: '#competitions' },
    { label: 'Journey', href: '#journey' },
    { label: 'About BotLeague', href: '#about' },
    { label: 'Categories', href: '#categories' },
    { label: 'Disciplines', href: '#disciplines' },
  ],
  'Participate': [
    { label: 'Register Team', href: '#join' },
    { label: 'Become a Judge', href: '#join' },
    { label: 'Volunteer', href: '#join' },
    { label: 'Community Forum', href: '#join' },
    { label: 'Rulebook PDF', href: '#' },
  ],
  'Support': [
    { label: 'Help Centre', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Press Kit', href: '#' },
    { label: 'Sponsorship', href: '#sponsors' },
  ],
};

const socialLinks = [
  { label: 'Twitter / X', icon: '𝕏', href: '#', id: 'footer-twitter' },
  { label: 'Instagram', icon: '📷', href: '#', id: 'footer-instagram' },
  { label: 'YouTube', icon: '▶', href: '#', id: 'footer-youtube' },
  { label: 'LinkedIn', icon: 'in', href: '#', id: 'footer-linkedin' },
  { label: 'Discord', icon: '💬', href: '#', id: 'footer-discord' },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const el = document.getElementById(href.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="footer" id="footer">
        <div className="footer-main">
          <div className="container">
            <div className="footer-grid">
              {/* Brand column */}
              <div className="footer-brand">
                <a href="#home" className="footer-logo" onClick={() => handleLinkClick('#home')}>
                  <div className="footer-logo-icon">B</div>
                  <span className="footer-logo-text">Bot<span>League</span></span>
                </a>
                <p className="footer-tagline">
                  India's ultimate competitive robotics ecosystem. Build. Compete. Dominate.
                  Shaping the next generation of engineers and innovators.
                </p>
                <div className="footer-social">
                  {socialLinks.map((s) => (
                    <a
                      key={s.id}
                      id={s.id}
                      href={s.href}
                      className="footer-social-link"
                      aria-label={s.label}
                      title={s.label}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Link columns */}
              {Object.entries(footerLinks).map(([colTitle, links]) => (
                <div key={colTitle}>
                  <h4 className="footer-col-title">{colTitle}</h4>
                  <ul className="footer-links">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="footer-link"
                          onClick={(e) => {
                            if (link.href.startsWith('#')) {
                              e.preventDefault();
                              handleLinkClick(link.href);
                            }
                          }}
                          id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="footer-bottom-inner">
              <p className="footer-copyright">
                © 2026 <span>BotLeague</span>. All rights reserved. Built for India's robotics revolution.
              </p>
              <nav className="footer-legal" aria-label="Legal links">
                <a href="#" className="footer-legal-link" id="footer-privacy">Privacy Policy</a>
                <a href="#" className="footer-legal-link" id="footer-terms">Terms of Service</a>
                <a href="#" className="footer-legal-link" id="footer-cookies">Cookie Policy</a>
              </nav>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={scrollTop}
        aria-label="Back to top"
        id="back-to-top"
      >
        ↑
      </button>
    </>
  );
}

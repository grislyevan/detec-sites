import { DetecLogo } from './DetecLogo';

const CONTACT_EMAIL = 'info@detecadg.com';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-inner">
        <div className="footer-brand">
          <DetecLogo size={36} className="logo-whimsy" />
          <span className="footer-name">Detec</span>
          <p className="footer-copy">© 2024 Detec</p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">X</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LI</a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <div className="footer-col">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#blog">Blog</a>
            <a href="#docs">Documentation</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#careers">Careers</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
          </div>
        </nav>
      </div>
    </footer>
  );
}

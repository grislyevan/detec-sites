import { DetecLogo } from './DetecLogo';

export function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="header-brand" aria-label="Detec home">
        <DetecLogo size={36} className="logo-whimsy" />
        <span className="header-name">Detec</span>
      </a>
    </header>
  );
}

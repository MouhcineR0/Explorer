import { Icon } from './Icon';

export function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Explorer home">
        <span className="wordmark-mark"><Icon name="compass" size={22} /></span>
        <span>Explorer<span className="wordmark-dot">.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#tour">The tour</a>
        <a href="#preview">App preview</a>
        <a href="#screens">Screens</a>
      </nav>
      <a className="button button-small button-outline" href="#download">
        <Icon name="download" size={16} />Get the app
      </a>
    </header>
  );
}

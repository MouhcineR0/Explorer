import { useState } from 'react';
import { Icon } from './Icon';
import { DOWNLOAD_URL, SOURCE_URL } from '../data/site';

export function Header({ night, onToggleTheme }: { night: boolean; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('button')?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a className="wordmark" href="#top" aria-label="DestIno home" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d="M20 0l6 6h8v8l6 6-6 6v8h-8l-6 6-6-6H6v-8l-6-6 6-6V6h8Zm10 10-14 6-6 14 14-6Z"/>
          <circle cx="20" cy="20" r="2.4" fill="currentColor"/>
        </svg><span translate="no">Dest<span>Ino</span></span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation"
        onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}<Icon name={open ? 'close' : 'menu'} /></button>
      <nav id="navigation" className="main-nav" data-open={open} aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href="#tour">App tour</a>
        <a href="#screens">Screens</a>
        <a href="#download">Get the app</a>
      </nav>
      <div className="header-actions">
        <button type="button" className="theme-toggle" aria-label="Desert night mode" aria-pressed={night}
          title={night ? 'Switch to daylight' : 'Switch to desert night'} onClick={() => { setOpen(false); onToggleTheme(); }}>
          <Icon name={night ? 'sun' : 'moon'} size={21} />
        </button>
        <a className="header-link" href={DOWNLOAD_URL ?? SOURCE_URL} target="_blank" rel="noreferrer">
          <Icon name={DOWNLOAD_URL ? 'download' : 'github'} size={18} />{DOWNLOAD_URL ? 'Download' : 'GitHub'}<span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

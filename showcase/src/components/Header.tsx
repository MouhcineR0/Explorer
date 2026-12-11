import { useState } from 'react';
import { Icon } from './Icon';
import { DOWNLOAD_URL, SOURCE_URL } from '../data/site';

export function Header() {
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
      <a className="wordmark" href="#top" aria-label="Explorer home" onClick={() => setOpen(false)}>
        <Icon name="compass" size={37} />Explorer
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation"
        onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}<Icon name={open ? 'close' : 'menu'} /></button>
      <nav id="navigation" className="main-nav" data-open={open} aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href="#tour">App tour</a>
        <a href="#preview">Live demo</a>
        <a href="#screens">Screens</a>
        <a href="#download">Get the app</a>
      </nav>
      <a className="header-link" href={DOWNLOAD_URL ?? SOURCE_URL} target="_blank" rel="noreferrer">
        <Icon name={DOWNLOAD_URL ? 'download' : 'github'} size={18} />{DOWNLOAD_URL ? 'Download' : 'GitHub'}<span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

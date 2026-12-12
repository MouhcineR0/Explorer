import { useEffect, useState } from 'react';
import { DownloadPanel } from './components/DownloadPanel';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductTour } from './components/ProductTour';
import { ScreenGallery } from './components/ScreenGallery';

export default function App() {
  const [night, setNight] = useState(document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', night ? '#091322' : '#fcfbf8');
  }, [night]);

  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      try {
        if (localStorage.getItem('explorer-theme')) return;
      } catch { return; }
      setNight(system.matches);
    };
    system.addEventListener('change', followSystem);
    return () => system.removeEventListener('change', followSystem);
  }, []);

  const toggleTheme = () => {
    setNight(!night);
    try {
      localStorage.setItem('explorer-theme', night ? 'light' : 'dark');
    } catch { /* Keep the choice for this page when storage is disabled. */ }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="page-shell" id="top">
        <Header night={night} onToggleTheme={toggleTheme} />
        <main id="main-content">
          <Hero night={night} />
          <ProductTour />
          <ScreenGallery />
          <DownloadPanel />
        </main>
        <footer className="site-footer">
          <div className="brand-story">
            <strong translate="no">DestIno</strong> means “my destination.” “Dest” comes from “destination,” and “Ino” means “mine” in Amazigh.
            <span>Part of the Explorer program</span>
          </div>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </>
  );
}

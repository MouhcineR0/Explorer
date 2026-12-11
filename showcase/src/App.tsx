import { useRef, useState } from 'react';
import { DownloadPanel } from './components/DownloadPanel';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductTour } from './components/ProductTour';
import { ScreenGallery } from './components/ScreenGallery';
import { TripPreview } from './components/TripPreview';

export default function App() {
  const [previewVersion, setPreviewVersion] = useState(0);
  const previewHeadingRef = useRef<HTMLHeadingElement>(null);

  const replayPreview = () => {
    setPreviewVersion((version) => version + 1);
    window.requestAnimationFrame(() => {
      previewHeadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      previewHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="page-shell" id="top">
        <Header />
        <main id="main-content">
          <Hero />
          <ProductTour />
          <TripPreview key={previewVersion} headingRef={previewHeadingRef} />
          <ScreenGallery />
          <DownloadPanel onReplay={replayPreview} />
        </main>
        <footer className="site-footer">
          <span>Explorer · A field guide to Morocco</span>
          <span>Interactive preview. No reservations will be made.</span>
        </footer>
      </div>
    </>
  );
}

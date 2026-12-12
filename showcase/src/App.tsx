import { DownloadPanel } from './components/DownloadPanel';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductTour } from './components/ProductTour';
import { ScreenGallery } from './components/ScreenGallery';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="page-shell" id="top">
        <Header />
        <main id="main-content">
          <Hero />
          <ProductTour />
          <ScreenGallery />
          <DownloadPanel />
        </main>
        <footer className="site-footer">
          <span>Explorer · A field guide to Morocco</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </>
  );
}

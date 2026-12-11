import { useRef, useState } from 'react';
import { screens } from '../data/screens';
import { Icon } from './Icon';
import { ScreenIllustration } from './ScreenIllustration';

export function ScreenGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const scrollScreens = (step: number) => {
    const list = rail.current;
    if (!list) return;
    const first = list.children[0] as HTMLElement;
    const second = list.children[1] as HTMLElement;
    list.scrollBy({ left: step * (second.offsetLeft - first.offsetLeft) });
  };
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndex = useRef(0);
  const selected = selectedIndex === null ? screens[0] : screens[selectedIndex];

  const openScreen = (index: number) => {
    lastTriggerIndex.current = index;
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  };

  const move = (direction: number) => {
    setSelectedIndex((current) => current === null ? 0 : (current + direction + screens.length) % screens.length);
  };

  return (
    <section className="screen-gallery section-shell" id="screens" aria-labelledby="screens-title">
      <div className="gallery-heading">
        <div className="section-heading">
          <p className="eyebrow"><span>03</span>Inside the app</p>
          <h2 id="screens-title">A closer look.<br /><em>Screen by screen.</em></h2>
        </div>
        <p>Explore five app screenshots and two illustrated previews. Select a screen to see it up close.</p>
      </div>

      <div className="rail-controls">
        <button type="button" className="icon-button" disabled={edges.start} onClick={() => scrollScreens(-1)} aria-label="Scroll gallery left"><Icon name="arrow" /></button>
        <button type="button" className="icon-button" disabled={edges.end} onClick={() => scrollScreens(1)} aria-label="Scroll gallery right"><Icon name="arrow" /></button>
      </div>
      <div className="gallery-grid" ref={rail} onScroll={event => {
        const list = event.currentTarget;
        const start = list.scrollLeft < 2;
        const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
        if (start !== edges.start || end !== edges.end) setEdges({ start, end });
      }}>
        {screens.map((screen, index) => (
          <figure className={`gallery-item gallery-item-${index + 1}`} key={screen.id}>
            <div className="gallery-image-wrap">
              {screen.assetPath ? <img src={screen.assetPath} alt={screen.alt} loading="lazy" width="455" height="933" /> : <ScreenIllustration variant={screen.id} />}
              <button
                type="button"
                className="gallery-trigger"
                ref={(node) => { triggerRefs.current[index] = node; }}
                onClick={() => openScreen(index)}
                aria-label={`View ${screen.title} preview at reading size`}
              >
                <span className="gallery-open"><Icon name="search" size={16} />View</span>
              </button>
            </div>
            <figcaption><span>{screen.title}</span><p>{screen.caption}</p><small>{screen.sourceType === 'capture' ? 'App capture' : 'Illustrated preview'}</small></figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className="screen-dialog"
        ref={dialogRef}
        aria-labelledby="gallery-dialog-title"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
        onClose={() => {
          setSelectedIndex(null);
          window.requestAnimationFrame(() => triggerRefs.current[lastTriggerIndex.current]?.focus());
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="dialog-content">
          <div className="dialog-header">
            <div><span>EXPLORER / SCREEN TOUR</span><h3 id="gallery-dialog-title" aria-live="polite">{selected.title}</h3></div>
            <button type="button" className="icon-button" aria-label="Close screen preview" onClick={() => dialogRef.current?.close()}><Icon name="close" size={22} /></button>
          </div>
          <div className="dialog-screen">
            {selected.assetPath ? <img src={selected.assetPath} alt={selected.alt} /> : <ScreenIllustration variant={selected.id} />}
          </div>
          <div className="dialog-footer">
            <p>{selected.caption} <span>{selected.sourceType === 'capture' ? 'App capture' : 'Illustrated preview'}</span></p>
            <div className="dialog-controls">
              <button type="button" className="button button-outline button-compact" onClick={() => move(-1)}><span aria-hidden="true">←</span>Previous</button>
              <span>{(selectedIndex ?? 0) + 1} / {screens.length}</span>
              <button type="button" className="button button-outline button-compact" onClick={() => move(1)}>Next<span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

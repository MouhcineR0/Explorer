import { useEffect, useRef, useState } from 'react';
import type { ScreenVariant } from '../data/screens';
import { Icon } from './Icon';
import { ScreenIllustration } from './ScreenIllustration';

const steps: { id: ScreenVariant; number: string; title: string; kicker: string; description: string; caption: string }[] = [
  {
    id: 'experience',
    number: '01',
    title: 'Discover a stay',
    kicker: 'Compare stays and amenities',
    description: 'See what the nightly rate covers, from meals to transport, before choosing your stay.',
    caption: 'Forest Dome  ·  Chefchaouen',
  },
  {
    id: 'guide',
    number: '02',
    title: 'Find a local guide',
    kicker: 'Filter by city, language, and interests',
    description: 'Explore guide profiles, spoken languages, cities, and specialties before making your choice.',
    caption: 'Guide search  ·  Languages and specialties',
  },
  {
    id: 'orders',
    number: '03',
    title: 'Keep track of a trip',
    kicker: 'Check the status of your bookings',
    description: 'Save the stays you love and return to your orders to see what is pending and what is confirmed.',
    caption: 'Bookings  ·  Pending and confirmed',
  },
];

const captures: Partial<Record<ScreenVariant, { src: string; alt: string }>> = {
  experience: {
    src: '/screens/experience.png',
    alt: 'Forest Dome details with inclusions and booking action',
  },
  guide: {
    src: '/screens/guide-order.png',
    alt: 'Guide discovery with interest, language, city, and gender filters',
  },
  orders: {
    src: '/screens/order.png',
    alt: 'DestIno Bookings showing a pending Desert Glamping stay and a confirmed guide reservation',
  },
};

export function ProductTour() {
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const active = steps[current];

  useEffect(() => {
    const section = track.current!;
    const content = panel.current!;
    let frame = 0;
    let previous = -1;

    const update = () => {
      frame = 0;
      // CSS removes the scroll runway for reduced motion and short screens.
      const travel = section.offsetHeight - content.offsetHeight;
      if (travel <= 0) {
        previous = -1;
        content.style.removeProperty('--progress');
        return;
      }
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / travel));
      if (progress === previous) return;
      previous = progress;
      content.style.setProperty('--progress', String(progress));
      setCurrent(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    observer.observe(content);
    window.addEventListener('scroll', schedule, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const choose = (index: number) => {
    const section = track.current!;
    const travel = section.offsetHeight - panel.current!.offsetHeight;
    if (travel <= 0) {
      setCurrent(index);
      return;
    }
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + travel * (index + 0.5) / steps.length });
  };

  return (
    <section className="tour-track" ref={track} id="tour" aria-labelledby="tour-title">
      <div className="tour section-shell" ref={panel}>
        <div className="section-heading">
          <h2 id="tour-title">Plan your trip<br /> <em>with DestIno.</em></h2>
        </div>
        <div className="tour-grid">
          <div className="tour-controls" role="group" aria-label="Choose a product screen">
            {steps.map((step, index) => (
              <button
                className={`tour-step ${current === index ? 'active' : ''}`}
                type="button"
                key={step.id}
                aria-pressed={current === index}
                aria-controls="tour-screen"
                onClick={() => choose(index)}
              >
                <span className="tour-step-number">{step.number}</span>
                <span className="tour-step-copy"><strong>{step.title}</strong><span>{step.kicker}</span></span>
                <Icon name="arrow" size={19} />
              </button>
            ))}
            <p className="tour-description" aria-live="polite">{active.description}</p>
          </div>
          <div className="tour-stage" data-feature={active.id}>
            <div className="tour-screen-wrap" id="tour-screen">
              <div className="phone-frame tour-phone">
                <div className="tour-display">
                  {steps.map((step, index) => {
                    const capture = captures[step.id];
                    return (
                      <div key={step.id} className="tour-slide" aria-hidden={index !== current}
                        data-position={index < current ? 'before' : index > current ? 'after' : 'current'}>
                        {capture ? <img className="phone-capture" src={capture.src} alt={capture.alt} loading="lazy" />
                          : <ScreenIllustration variant={step.id} />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <p className="tour-caption"><span>{active.number} / 03</span>{active.caption}</p>
            <div className="tour-progress" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

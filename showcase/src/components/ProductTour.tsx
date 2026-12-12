import { useEffect, useRef, useState } from 'react';
import type { ScreenVariant } from '../data/screens';
import { Icon } from './Icon';
import { ScreenIllustration } from './ScreenIllustration';

const steps: { id: ScreenVariant; number: string; title: string; kicker: string; description: string; caption: string }[] = [
  {
    id: 'experience',
    number: '01',
    title: 'Discover a stay',
    kicker: 'Start somewhere memorable',
    description: 'Browse distinctive stays, compare the details, and open the one that feels like your kind of trip.',
    caption: 'From a first look to a place you can imagine calling home for the night.',
  },
  {
    id: 'guide',
    number: '02',
    title: 'Find a local guide',
    kicker: 'Travel with local context',
    description: 'Explore guide profiles, spoken languages, cities, and specialties before making your choice.',
    caption: 'A guide who matches your language, interests, and pace.',
  },
  {
    id: 'orders',
    number: '03',
    title: 'Keep track of a trip',
    kicker: 'Everything in one place',
    description: 'Save the stays you love and return to your orders to see what is pending and what is confirmed.',
    caption: 'Less time searching through notes. More time looking forward to the journey.',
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
          <p className="eyebrow"><span>01</span>App tour</p>
          <h2 id="tour-title">One trip. <br /><em>Three simple steps.</em></h2>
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
          <div className="tour-stage">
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

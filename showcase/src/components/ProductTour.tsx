import { useState } from 'react';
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
  const [activeId, setActiveId] = useState<ScreenVariant>('experience');
  const active = steps.find((step) => step.id === activeId) ?? steps[0];
  const capture = captures[active.id];

  return (
    <section className="tour section-shell" id="tour" aria-labelledby="tour-title">
      <div className="section-heading">
        <p className="eyebrow"><span>02</span>How Explorer fits into a trip</p>
        <h2 id="tour-title">One journey.<br /><em>Three simple steps.</em></h2>
      </div>
      <div className="tour-grid">
        <div className="tour-controls" role="group" aria-label="Choose a product screen">
          {steps.map((step) => (
            <button
              className={`tour-step ${activeId === step.id ? 'active' : ''}`}
              type="button"
              key={step.id}
              aria-pressed={activeId === step.id}
              aria-controls="tour-screen"
              onClick={() => setActiveId(step.id)}
            >
              <span className="tour-step-number">{step.number}</span>
              <span className="tour-step-copy"><strong>{step.title}</strong><span>{step.kicker}</span></span>
              <Icon name="arrow" size={19} />
            </button>
          ))}
          <p className="tour-description">{active.description}</p>
        </div>
        <div className="tour-stage">
          <div className="tour-screen-wrap" id="tour-screen" key={active.id}>
            <div className="phone-frame tour-phone">
              {capture ? <img className="phone-capture" src={capture.src} alt={capture.alt} loading="lazy" /> : <ScreenIllustration variant={active.id} />}
            </div>
          </div>
          <p className="tour-caption"><span>{active.number} / 03</span>{active.caption}</p>
        </div>
      </div>
    </section>
  );
}

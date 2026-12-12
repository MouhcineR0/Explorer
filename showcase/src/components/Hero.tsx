import { useState } from 'react';
import { screens } from '../data/screens';
import { Icon } from './Icon';

const features = [
  {
    id: 'home', name: 'Explore', image: 'oasis',
    copy: 'Find a place to stay, meet local guides, and keep your bookings together in DestIno.',
  },
  {
    id: 'featured', name: 'Experiences', image: 'chefchaouen-1600',
    copy: 'From Chefchaouen to the Atlas Mountains, save the experiences you want to come back to.',
  },
  {
    id: 'experience', name: 'Stays', image: 'dome',
    copy: 'Look inside the Forest Dome, check the nightly rate, and see what’s included before you book.',
  },
];

export function Hero({ night }: { night: boolean }) {
  const [active, setActive] = useState(0);
  const current = features[active];
  const image = night && active === 0 ? 'oasis-night' : current.image;
  const move = (offset: number) => setActive(index => (index + offset + features.length) % features.length);

  return (
    <section className="hero" aria-labelledby="hero-title" data-scene={current.id}>
      <img className="landscape" key={image} src={'/images/' + image + '.jpg'} alt="" fetchPriority="high" />
      <div className="hero-copy">
        <h1 id="hero-title"><span>Morocco</span> in your pocket.</h1>
        <p className="hero-intro" aria-live="polite">{current.copy}</p>
        <a className="button tour-link" href="#tour"><Icon name="play" size={15} />Take the app tour</a>
      </div>
      <div className="device-stage" role="group" aria-label="Explore DestIno screens">
        {features.map((feature, index) => {
          const screen = screens.find(item => item.id === feature.id)!;
          const offset = (index - active + features.length) % features.length;
          return (
            <button key={feature.id} type="button" className="hero-device"
              aria-label={feature.name} aria-pressed={index === active}
              data-side={['center', 'right', 'left'][offset]}
              onClick={() => setActive(index)}>
              <img src={screen.assetPath ?? undefined} width="455" height="933" alt={screen.alt} />
            </button>
          );
        })}
      </div>
      <div className="scene-controls">
        <button type="button" aria-label="Previous landscape" onClick={() => move(-1)}><Icon name="arrow" size={19} /></button>
        <span>{current.name}</span>
        <button type="button" aria-label="Next landscape" onClick={() => move(1)}><Icon name="arrow" size={19} /></button>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Icon } from './Icon';

const scenes = [
  { image: 'sahara.jpg', place: 'Merzouga', region: 'Sahara Desert' },
  { image: 'chefchaouen-1600.jpg', place: 'Chefchaouen', region: 'Rif Mountains' },
  { image: 'dome.jpg', place: 'Forest Dome', region: 'Chefchaouen' },
];

export function Hero({ night }: { night: boolean }) {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  const image = night && index === 0 ? 'sahara-night.jpg' : scene.image;
  const move = (step: number) => setIndex(i => (i + step + scenes.length) % scenes.length);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="landscape" key={image} src={'/images/' + image} alt="" fetchPriority="high" />
      <div className="hero-copy">
        <p className="hero-kicker"><span />Your Morocco travel app</p>
        <h1 id="hero-title">Morocco,<br /><em>your way.</em></h1>
        <p className="hero-intro">Discover unique stays and local guides across Morocco. Keep your trip details together with DestIno.</p>
        <div className="hero-actions">
          <a className="button" href="#tour"><Icon name="play" size={17} />Take the app tour</a>
          <a className="button" href="#screens"><Icon name="grid" size={17} />View screens</a>
        </div>
      </div>
      <a className="hero-device" href="#tour" aria-label="Take the DestIno app tour">
        <img src="/screens/home.png" width="455" height="933" alt="DestIno home with Chefchaouen and trip essentials" fetchPriority="high" />
      </a>
      <div className="scenic-controls" role="group" aria-label="Moroccan landscapes">
        <button type="button" aria-label="Previous landscape" onClick={() => move(-1)}><Icon name="arrow" /></button>
        <button type="button" aria-label="Next landscape" onClick={() => move(1)}><Icon name="arrow" /></button>
        <span className="scene-count" aria-hidden="true">0{index + 1}<span><i style={{ width: ((index + 1) / scenes.length * 100) + '%' }} /></span>03</span>
        <span className="place" aria-live="polite" aria-atomic="true"><Icon name="map-pin" size={17} />{scene.place}, {scene.region}</span>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Icon } from './Icon';

const guides = [
  { name: 'Salma', route: 'A walk through Chefchaouen', languages: ['English', 'Arabic', 'Spanish'], detail: 'Explore the blue lanes, then walk up to a viewpoint over the medina.' },
  { name: 'Idris', route: 'An evening in Agafay', languages: ['English', 'Arabic', 'French'], detail: 'Follow the rocky ridges at sunset and learn to spot constellations after dark.' },
];

const plans = [
  { title: 'Traveler', data: '5 GB', use: 'Maps, messages and checking reservations' },
  { title: 'Explorer', data: '10 GB', use: 'Sharing photos and making video calls on the road' },
];

export function TripEssentials({ kind }: { kind: 'Guides' | 'SIM cards' }) {
  const [language, setLanguage] = useState('All languages');
  const isGuide = kind === 'Guides';
  return (
    <>
      <div className="preview-view-heading">
        <h3>{isGuide ? 'Meet a local guide' : 'Compare sample SIM plans'}</h3>
        {isGuide && (
          <select aria-label="Guide language" value={language} onChange={event => setLanguage(event.target.value)}>
            {['All languages', 'English', 'Arabic', 'French', 'Spanish'].map(item => <option key={item}>{item}</option>)}
          </select>
        )}
      </div>
      <div className="preview-stay-grid" aria-live="polite">
        {isGuide ? guides.filter(guide => language === 'All languages' || guide.languages.includes(language)).map(guide => (
          <article className="essential" key={guide.name}>
            <Icon name="user" size={28} />
            <h4>{guide.route}</h4>
            <strong>{guide.name} speaks {guide.languages.join(', ')}</strong>
            <p>{guide.detail}</p>
          </article>
        )) : plans.map(plan => (
          <article className="essential" key={plan.title}>
            <Icon name="globe" size={28} />
            <h4>{plan.title} · {plan.data}</h4>
            <strong>Maroc Telecom</strong>
            <p>{plan.use}</p>
          </article>
        ))}
      </div>
      <p className="sample-hint">{isGuide ? 'These example profiles show how to find a guide in your language.' : 'Illustrative plans only. Check current offers at a local SIM agency.'}</p>
    </>
  );
}

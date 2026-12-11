import { DOWNLOAD_URL, SOURCE_URL } from '../data/site';
import { Icon } from './Icon';

export function DownloadPanel({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="download-panel section-shell" id="download" aria-labelledby="download-title">
      <div className="download-art" aria-hidden="true"><img src="/images/zelij.png" alt="" loading="lazy" /></div>
      <div className="download-copy">
        <p className="eyebrow eyebrow-light"><span>05</span>Your next journey, kept together</p>
        <h2 id="download-title">Morocco is out there.<br /><em>Keep Explorer in your pocket.</em></h2>
        <p>Discover stays and local guides, explore partner agencies, manage your profile, and choose English, French, Spanish, or Arabic.</p>
        <div className="download-actions">
          {DOWNLOAD_URL ? (
            <a className="button button-light" href={DOWNLOAD_URL} target="_blank" rel="noreferrer"><Icon name="download" size={18} />Download for Android</a>
          ) : (
            <button className="button button-light" type="button" disabled title="A verified public download link has not been added yet"><Icon name="download" size={18} />Download for Android</button>
          )}
          <button type="button" className="button button-ghost-light" onClick={onReplay}>Replay the preview<Icon name="arrow" size={17} /></button>
        </div>
        <p className="download-note">{DOWNLOAD_URL ? 'Opens the verified app download link.' : 'Public APK/store link coming soon. The showcase is ready for your verified URL.'}</p>
      </div>
      <a className="source-link" href={SOURCE_URL} target="_blank" rel="noreferrer"><Icon name="github" size={19} />View the project on GitHub<span aria-hidden="true">↗</span></a>
    </section>
  );
}

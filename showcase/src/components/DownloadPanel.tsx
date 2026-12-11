import { DOWNLOAD_URL, SOURCE_URL } from '../data/site';
import { Icon } from './Icon';

export function DownloadPanel({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="download-panel section-shell" id="download" aria-labelledby="download-title">
      <div className="download-art" aria-hidden="true"><img src="/images/zelij.png" alt="" loading="lazy" /></div>
      <div className="download-copy">
        <h2 id="download-title">Keep Morocco<br /><em>in your pocket.</em></h2>
        <p>{DOWNLOAD_URL ? 'Take Explorer with you on Android.' : 'Explorer is coming to Android. Until then, try planning a trip here in your browser.'}</p>
        <p className="languages"><Icon name="globe" size={18} />English · Français · Español · <span lang="ar">العربية</span></p>
        <div className="download-actions">
          {DOWNLOAD_URL && <a className="button button-light" href={DOWNLOAD_URL} target="_blank" rel="noreferrer"><Icon name="download" size={18} />Download for Android</a>}
          <button type="button" className={DOWNLOAD_URL ? 'button button-ghost-light' : 'button button-light'} onClick={onReplay}><Icon name="play" size={16} />Replay the preview</button>
        </div>
      </div>
      <a className="source-link" href={SOURCE_URL} target="_blank" rel="noreferrer"><Icon name="github" size={19} />View Explorer on GitHub<span aria-hidden="true">↗</span></a>
    </section>
  );
}

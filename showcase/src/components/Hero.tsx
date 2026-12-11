import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span>01</span>A field guide to Morocco</p>
        <h1 id="hero-title">Find your way<br />through <em>Morocco.</em></h1>
        <p className="hero-intro">Discover places to stay, meet local guides, and keep your bookings together in Explorer.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#preview">Try the app preview<Icon name="arrow" size={18} /></a>
          <a className="text-link" href="#screens">See the screens<span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-meta" aria-label="Product highlights">
          <span><Icon name="check" size={15} />Stays, guides & agencies</span>
          <span><Icon name="globe" size={15} />EN · FR · ES · AR</span>
        </div>
      </div>

      <div className="hero-visual">
        <figure className="hero-photo">
          <picture>
            <source srcSet="/images/chefchaouen-800.jpg 800w, /images/chefchaouen-1600.jpg 1600w" sizes="(max-width: 760px) 100vw, 60vw" />
            <img src="/images/chefchaouen-1600.jpg" alt="A sunlit blue square and ornate fountain in Chefchaouen" fetchPriority="high" />
          </picture>
          <figcaption><span>Chefchaouen, Morocco</span><span>35.1688° N · 5.2636° W</span></figcaption>
        </figure>
        <div className="hero-phone" aria-label="Real capture of the Explorer home screen">
          <div className="phone-frame">
            <img className="phone-capture" src="/screens/home.png" alt="Explorer home with Chefchaouen, search, trip essentials, and a local guide" />
          </div>
          <span className="preview-label">Real app capture</span>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>EXPLORE</span><Icon name="compass" size={30} /><span>MOROCCO</span></div>
      </div>
    </section>
  );
}

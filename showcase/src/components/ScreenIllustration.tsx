import type { ScreenVariant } from '../data/screens';
import { Icon } from './Icon';

const illustratedStay = {
  title: 'Desert Glamping',
  location: 'Agafay Desert, Morocco',
  image: '/images/desert.jpg',
  description: 'Spend a night under the stars in Agafay.',
};

function AppChrome({ title }: { title: string }) {
  return (
    <>
      <div className="app-status"><span>9:41</span><span>● ◖ ▰</span></div>
      <div className="app-chrome">
        <span className="app-chrome-brand"><img src="/images/destino-mark.svg" alt="" width="18" height="18" />{title}</span>
        <span className="app-chrome-actions"><Icon name="globe" size={14} /><Icon name="user" size={14} /></span>
      </div>
    </>
  );
}

function StayRow({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mini-stay ${compact ? 'mini-stay-compact' : ''}`}>
      <img src={illustratedStay.image} alt="" />
      <div><strong>{illustratedStay.title}</strong><span>{illustratedStay.location}</span><b>From $120 per guest per night</b></div>
    </div>
  );
}

export function ScreenIllustration({ variant, className = '' }: { variant: ScreenVariant; className?: string }) {
  return (
    <div className={`screen-illustration ${className}`} aria-hidden="true">
      {(variant === 'home' || variant === 'featured') && (
        <div className="illustration-page">
          <AppChrome title="DestIno" />
          <div className="home-photo-wrap">
            <img className="illustration-hero" src="/images/chefchaouen-800.jpg" alt="" />
            <span className="photo-badge">TOP DESTINATION</span>
            <strong>Chefchaouen</strong><span>The Blue Pearl awaits you</span>
          </div>
          <div className="illustration-services">
            <span>SIM</span><span>Cash</span><span>Stays</span><span>Ride</span>
          </div>
          <div className="illustration-section-title"><strong>Featured Experiences</strong><span>View all</span></div>
          <StayRow />
          <div className="app-tabbar"><Icon name="home" size={15} /><Icon name="heart" size={15} /><Icon name="compass" size={16} /><Icon name="calendar" size={15} /><Icon name="user" size={15} /></div>
        </div>
      )}

      {variant === 'search' && (
        <div className="illustration-page">
          <AppChrome title="Search & filters" />
          <div className="mock-search"><Icon name="search" size={14} />Desert</div>
          <div className="mock-chips"><span className="active">All</span><span>Nature</span><span>Popular</span></div>
          <p className="mock-result-count">2 results</p>
          <StayRow /><StayRow compact />
          <div className="mock-filter-bar"><span>Price range</span><strong>$50 — $200</strong></div>
        </div>
      )}

      {variant === 'guide' && (
        <div className="illustration-page">
          <AppChrome title="Guide details" />
          <div className="guide-profile">
            <div className="guide-avatar"><Icon name="user" size={34} /></div>
            <h4>Youssef El Idrissi</h4>
            <span><Icon name="map-pin" size={13} />Marrakech, Morocco</span>
            <b>★ 4.9 <small>(120 reviews)</small></b>
          </div>
          <div className="mock-info"><strong>About</strong><p>Local guide with a passion for storytelling and authentic experiences.</p></div>
          <div className="mock-info"><strong>Languages</strong><p>English, French, Arabic</p></div>
          <div className="mock-info"><strong>Specialties</strong><p>History, Food Tours</p></div>
          <span className="mock-primary">Book this guide</span>
        </div>
      )}

      {variant === 'experience' && (
        <div className="illustration-page">
          <img className="detail-photo" src={illustratedStay.image} alt="" />
          <div className="detail-content">
            <span className="mock-eyebrow">POPULAR</span>
            <h3>{illustratedStay.title}</h3>
            <span className="mock-location"><Icon name="map-pin" size={13} />{illustratedStay.location}</span>
            <h4>About this experience</h4>
            <p>{illustratedStay.description}</p>
            <div className="mock-price"><span>Starting from</span><strong>$120<small>/night</small></strong></div>
            <span className="mock-primary">Book now</span>
          </div>
        </div>
      )}

      {variant === 'wishlist' && (
        <div className="illustration-page">
          <AppChrome title="Wishlist" />
          <div className="wishlist-count">1 saved</div>
          <StayRow />
          <div className="saved-note"><Icon name="heart" size={20} /><strong>Your next idea, kept close.</strong><p>Save experiences and return to them whenever you are ready.</p></div>
        </div>
      )}

      {variant === 'orders' && (
        <div className="illustration-page">
          <AppChrome title="Bookings" />
          <p className="orders-subtitle">Track your upcoming travel plans.</p>
          <div className="order-card">
            <div><strong>{illustratedStay.title}</strong><span>{illustratedStay.location}</span></div>
            <b className="pending-badge">Pending</b>
            <hr />
            <span><Icon name="calendar" size={14} />12–13 June 2027</span>
            <small>1 night · 2 guests</small>
          </div>
          <div className="order-help"><Icon name="check" size={18} /><p>Your booking is in place. Its status will appear here.</p></div>
        </div>
      )}
    </div>
  );
}

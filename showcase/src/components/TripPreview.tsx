import { useState, type RefObject } from 'react';
import { findStay, SAMPLE_ITINERARY, stays, type Stay } from '../data/stays';
import { Icon } from './Icon';

type PreviewTab = 'explore' | 'saved' | 'details' | 'orders';
type SampleOrder = { id: string; stayId: string; status: 'Pending' };

const tabLabels: { id: PreviewTab; label: string }[] = [
  { id: 'explore', label: 'Explore' },
  { id: 'saved', label: 'Saved' },
  { id: 'details', label: 'Details' },
  { id: 'orders', label: 'Orders' },
];

export function TripPreview({ headingRef }: { headingRef: RefObject<HTMLHeadingElement | null> }) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('explore');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState(stays[0].id);
  const [orders, setOrders] = useState<SampleOrder[]>([]);
  const [announcement, setAnnouncement] = useState('');
  const selectedStay = findStay(selectedId) ?? stays[0];
  const savedStays = stays.filter((stay) => savedIds.includes(stay.id));

  const openDetails = (stay: Stay) => {
    setSelectedId(stay.id);
    setActiveTab('details');
  };

  const toggleSaved = (stay: Stay) => {
    const isSaved = savedIds.includes(stay.id);
    setSavedIds((current) => isSaved ? current.filter((id) => id !== stay.id) : [...current, stay.id]);
    setAnnouncement(isSaved ? `${stay.title} removed from saved stays.` : `${stay.title} added to saved stays.`);
  };

  const addSampleBooking = () => {
    const alreadyBooked = orders.some((order) => order.stayId === selectedStay.id);
    if (!alreadyBooked) {
      setOrders((current) => [...current, { id: `sample-${selectedStay.id}`, stayId: selectedStay.id, status: 'Pending' }]);
    }
    setAnnouncement(alreadyBooked
      ? `${selectedStay.title} is already in your sample orders.`
      : `${selectedStay.title} was added to Orders with Pending status.`);
    setActiveTab('orders');
  };

  const reset = () => {
    setSavedIds([]);
    setSelectedId(stays[0].id);
    setOrders([]);
    setActiveTab('explore');
    setAnnouncement('The sample journey has been reset.');
    headingRef.current?.focus();
  };

  const renderStayCards = (items: Stay[]) => (
    <div className="preview-stay-grid">
      {items.map((stay) => {
        const isSaved = savedIds.includes(stay.id);
        return (
          <article className="preview-stay-card" key={stay.id}>
            <img src={stay.image} alt={stay.imageAlt} loading="lazy" />
            <div className="preview-stay-body">
              <span className="preview-category">{stay.category}</span>
              <h4>{stay.title}</h4>
              <p><Icon name="map-pin" size={14} />{stay.location}</p>
              <div className="preview-card-actions">
                <button type="button" className="button button-primary button-compact" onClick={() => openDetails(stay)}>View details<Icon name="arrow" size={15} /></button>
                <button
                  type="button"
                  className={`save-button ${isSaved ? 'saved' : ''}`}
                  aria-label={`${isSaved ? 'Remove' : 'Save'} ${stay.title}${isSaved ? ' from saved stays' : ''}`}
                  aria-pressed={isSaved}
                  onClick={() => toggleSaved(stay)}
                >
                  <Icon name="heart" size={18} /><span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section className="trip-preview section-shell" id="preview" aria-labelledby="preview-title">
      <div className="preview-heading-row">
        <div className="section-heading">
          <p className="eyebrow"><span>03</span>A journey you can try</p>
          <h2 id="preview-title" ref={headingRef} tabIndex={-1}>A little of Explorer.<br /><em>Right in your browser.</em></h2>
        </div>
        <div className="preview-intro">
          <p>Browse two stays, save a favorite, and see how a booking finds its place in Orders.</p>
          <span className="simulation-notice"><Icon name="check" size={15} />Interactive preview. No reservation will be made.</span>
        </div>
      </div>

      <div className="preview-workspace">
        <div className="preview-window-bar">
          <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>EXPLORER / SAMPLE JOURNEY</span>
          <button type="button" onClick={reset}>Reset</button>
        </div>
        <div className="preview-tabs" aria-label="Sample journey sections">
          {tabLabels.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={activeTab === tab.id ? 'active' : ''}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              {tab.id === 'saved' && savedIds.length > 0 ? <span>{savedIds.length}</span> : null}
              {tab.id === 'orders' && orders.length > 0 ? <span>{orders.length}</span> : null}
            </button>
          ))}
        </div>

        <div className="preview-panel" aria-live="off">
          {activeTab === 'explore' && (
            <div className="preview-view">
              <div className="preview-view-heading"><div><span>EXPLORE MOROCCO</span><h3>Two ideas for your next escape</h3></div><Icon name="compass" size={28} /></div>
              {renderStayCards(stays)}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="preview-view">
              <div className="preview-view-heading"><div><span>YOUR SHORTLIST</span><h3>Saved for another look</h3></div><Icon name="heart" size={26} /></div>
              {savedStays.length > 0 ? renderStayCards(savedStays) : (
                <div className="preview-empty">
                  <Icon name="bookmark" size={34} />
                  <h4>Your saved stays will appear here</h4>
                  <p>Keep the interesting ones close while you explore.</p>
                  <button type="button" className="button button-primary" onClick={() => setActiveTab('explore')}>Browse stays<Icon name="arrow" size={16} /></button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'details' && (
            <div className="preview-view preview-details">
              <img className="preview-detail-image" src={selectedStay.image} alt={selectedStay.imageAlt} loading="lazy" />
              <div className="preview-detail-copy">
                <span className="preview-category">{selectedStay.category}</span>
                <h3>{selectedStay.title}</h3>
                <p className="preview-location"><Icon name="map-pin" size={15} />{selectedStay.location}</p>
                <p>{selectedStay.description}</p>
                <div className="sample-itinerary">
                  <span>Sample itinerary</span>
                  <strong>{SAMPLE_ITINERARY.label}</strong>
                  <p>{SAMPLE_ITINERARY.nights} night · {SAMPLE_ITINERARY.guests} guests</p>
                  <p>Example total: <strong>${selectedStay.pricePerNight * SAMPLE_ITINERARY.nights * SAMPLE_ITINERARY.guests}</strong></p>
                </div>
                <button type="button" className="button button-primary" onClick={addSampleBooking}>Add sample booking<Icon name="arrow" size={17} /></button>
                <small>Interactive preview only. No reservation or payment will be made.</small>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="preview-view">
              <div className="preview-view-heading"><div><span>YOUR TRIP</span><h3>Sample orders</h3></div><Icon name="calendar" size={26} /></div>
              {orders.length > 0 ? (
                <div className="sample-orders">
                  {orders.map((order) => {
                    const stay = findStay(order.stayId)!;
                    return (
                      <article className="sample-order" key={order.id}>
                        <img src={stay.image} alt="" />
                        <div><h4>{stay.title}</h4><p>{stay.location}</p><span>{SAMPLE_ITINERARY.label} · {SAMPLE_ITINERARY.guests} guests</span></div>
                        <strong className="pending-badge">{order.status}</strong>
                      </article>
                    );
                  })}
                  <p className="orders-footnote">These are local sample orders. Reloading or replaying clears them.</p>
                </div>
              ) : (
                <div className="preview-empty">
                  <Icon name="calendar" size={34} />
                  <h4>No sample bookings yet</h4>
                  <p>Open a stay and add its sample itinerary to see it here.</p>
                  <button type="button" className="button button-primary" onClick={() => setActiveTab('explore')}>Find a stay<Icon name="arrow" size={16} /></button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    </section>
  );
}

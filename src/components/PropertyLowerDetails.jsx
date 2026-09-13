import './PropertyLowerDetails.css';
import { CleanlinessIcon, AccuracyIcon, CheckInIcon, CommunicationIcon, LocationIcon, ValueIcon } from './icons/RatingIcons';

export default function PropertyLowerDetails({ listing }) {
  const { host, rating, reviewCount, ratingsBreakdown, reviews, location } = listing;

  const categoryIcons = {
    cleanliness: <CleanlinessIcon />,
    accuracy: <AccuracyIcon />,
    checkIn: <CheckInIcon />,
    communication: <CommunicationIcon />,
    location: <LocationIcon />,
    value: <ValueIcon />,
  };

  const reviewTags = [
    { name: 'Condition', count: 4, icon: '✨' },
    { name: 'Hospitality', count: 8, icon: '🎁' },
    { name: 'Cleanliness', count: 4, icon: '🧼' },
    { name: 'Amenities', count: 2, icon: '🍽️' },
    { name: 'Decor', count: 3, icon: '🖼️' },
    { name: 'Indoor spaces', count: 4, icon: '🏠' },
    { name: 'Location', count: 5, icon: '📍' }
  ];

  const nearbyStays = [
    { id: 1, img: '/images/photo3.jpg', title: 'Modern Malibu Villa', distance: '1.2 km away', price: '₹850' },
    { id: 2, img: '/images/photo2.jpg', title: 'Oceanfront Glass House', distance: '2.5 km away', price: '₹1,200' },
    { id: 3, img: '/images/photo4.jpg', title: 'Seaside Modern Oasis', distance: '0.8 km away', price: '₹950' },
    { id: 4, img: '/images/photo5.jpg', title: 'Cliffside Estate', distance: '3.1 km away', price: '₹1,500' },
    { id: 5, img: '/images/photo6.jpg', title: 'Beachfront Bungalow', distance: '1.5 km away', price: '₹725' },
  ];

  return (
    <div className="lower-full-width-sections">
      {/* Rating & Reviews Section */}
      <section id="reviews-section" className="details-section reviews-section">
        {/* Guest Favourite Top Section */}
        <div className="guest-favourite-top">
          <div className="laurels-score-container">
            <img src="dist/assets/laurel-left.png" alt="Laurel Left" className="laurel-img-left" style={{ mixBlendMode: 'multiply' }} />
            <div className="favourite-score-center">
              <span className="big-rating-number">{rating.toFixed(2)}</span>
            </div>
            <img src="dist/assets/laurel-right.png" alt="Laurel Right" className="laurel-img-right" style={{ mixBlendMode: 'multiply' }} />
          </div>
          <div className="favourite-text-container">
            <h3 className="favourite-title">Guest favourite</h3>
            <p className="favourite-subtext">
              This home is a guest favourite based on ratings, reviews and<br />reliability
            </p>
            <div className="how-reviews-work">
               <a href="#how-reviews-work">How reviews work</a>
            </div>
          </div>
        </div>

        {/* Rating Summary Row */}
        <div className="category-ratings-row">
          <div className="overall-rating-block">
            <h4 className="overall-rating-title">Overall rating</h4>
            <div className="overall-rating-horizontal-bars">
               {[
                 { label: '5', width: '90%' },
                 { label: '4', width: '5%' },
                 { label: '3', width: '0%' },
                 { label: '2', width: '0%' },
                 { label: '1', width: '0%' }
               ].map(bar => (
                 <div key={bar.label} className="horiz-bar-row">
                   <span className="horiz-bar-label">{bar.label}</span>
                   <div className="horiz-bar-track">
                     <div className="horiz-bar-fill" style={{ width: bar.width }}></div>
                   </div>
                 </div>
               ))}
            </div>
          </div>
          
          <div className="category-ratings-divider"></div>

          {/* 6 Category Rating Blocks */}
          {Object.entries(ratingsBreakdown || {}).flatMap(([key, score], idx, arr) => {
            const block = (
              <div key={key} className="category-rating-block">
                <span className="block-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span className="block-score">{score.toFixed(1)}</span>
                <div className="block-icon">{categoryIcons[key] || categoryIcons.cleanliness}</div>
              </div>
            );
            if (idx < arr.length - 1) {
              return [block, <div key={`div-${key}`} className="category-ratings-divider"></div>];
            }
            return [block];
          })}
        </div>

        {/* Review Tags Chips */}
        <div className="review-tags-chips">
          {reviewTags.map((tag) => (
            <span key={tag.name} className="review-chip-pill">
              <span className="chip-icon">{tag.icon}</span>
              <span className="chip-name">{tag.name}</span>
              <span className="chip-count">{tag.count}</span>
            </span>
          ))}
        </div>

        {/* Review Cards Grid (~520 x 189px each in 2-column layout) */}
        <div className="reviews-cards-grid">
          {reviews?.map((rev) => (
            <article key={rev.id} className="review-card">
              <div className="reviewer-header">
                <img src={rev.avatar} alt={rev.author} className="reviewer-avatar" />
                <div className="reviewer-meta">
                  <h3 className="reviewer-name">{rev.author}</h3>
                  <span className="review-membership">{rev.duration || '2 years on Airbnb'}</span>
                </div>
              </div>
              <div className="review-stars-date">
                 <span className="review-stars">★★★★★</span>
                 <span className="review-dot">•</span>
                 <span className="review-date">{rev.date}</span>
              </div>
              <p className="review-content">{rev.content}</p>
            </article>
          ))}
        </div>

        <button type="button" className="secondary-outline-btn">
          Show all {reviewCount} reviews
        </button>
      </section>

      {/* Location / Map Section */}
      <section id="location-section" className="details-section location-section">
        <h2 className="section-heading-22">Where you'll be</h2>
        <p className="location-subtitle">{location}</p>

        <div className="location-map-card">
          <div className="map-controls">
            <button type="button" className="map-ctrl-btn" aria-label="Zoom in">+</button>
            <button type="button" className="map-ctrl-btn" aria-label="Zoom out">−</button>
          </div>
          <div className="map-pin-badge">
            <div className="pin-circle">
              <svg viewBox="0 0 32 32" className="home-pin-svg" aria-hidden="true">
                <path d="M16 2L2 14h4v14h20V14h4L16 2z" />
              </svg>
            </div>
          </div>
        </div>

        <p className="exact-location-note">Exact location will be provided after booking.</p>
        <div className="neighbourhood-text">
          <p>
            Located directly on the Malibu coast with private beach access. Walking distance to seaside dining, scenic hiking trails, and local artisanal cafes.
          </p>
          <button type="button" className="show-more-btn">
            <span>Show more</span>
            <svg viewBox="0 0 18 18" aria-hidden="true" className="chevron-icon">
              <path d="m4.29 6.29 4.29 4.3 4.29-4.3a1 1 0 1 1 1.42 1.42l-5 5a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 1.42-1.42z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </section>

      {/* Meet Your Host Section */}
      <section className="details-section host-profile-detail-section">
        <h2 className="section-heading-22">Meet your host</h2>

        <div className="host-section-grid">
          {/* Left Column */}
          <div className="host-section-left">
            <div className="host-profile-card">
              <div className="host-card-left-part">
                <div className="host-avatar-large-wrapper">
                  <img src={host?.avatar} alt={host?.name} className="large-host-avatar" />
                  {host?.superhost && (
                    <span className="superhost-badge-large" title="Superhost">
                      <svg viewBox="0 0 16 16" className="badge-svg">
                        <path d="M8 0L2 4v6c0 3.8 2.6 7.3 6 8 3.4-.7 6-4.2 6-8V4L8 0z" />
                      </svg>
                    </span>
                  )}
                </div>
                <h3 className="host-card-name">{host?.name}</h3>
                <p className="host-superhost-sub">Host</p>
              </div>

              <div className="host-card-divider"></div>

              <div className="host-card-right-part">
                <div className="stat-box">
                  <span className="stat-num">{reviewCount}</span>
                  <span className="stat-label">Reviews</span>
                </div>
                <div className="stat-horizontal-divider"></div>
                <div className="stat-box">
                  <span className="stat-num">{rating.toFixed(2)}<span className="stat-star">★</span></span>
                  <span className="stat-label">Rating</span>
                </div>
                <div className="stat-horizontal-divider"></div>
                <div className="stat-box">
                  <span className="stat-num">7</span>
                  <span className="stat-label">Years hosting</span>
                </div>
              </div>
            </div>

            <div className="host-personal-details">
              <div className="personal-detail-item">
                <svg viewBox="0 0 32 32" className="personal-icon" aria-hidden="true" fill="currentColor">
                  <path d="M22 6a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v2H5v2h22V8h-5V6zm-8-2h4a2 2 0 0 1 2 2v2h-8V6a2 2 0 0 1 2-2zM5 12h22v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V12zm11 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                </svg>
                <span>Born in the 80s</span>
              </div>
              <div className="personal-detail-item">
                <svg viewBox="0 0 32 32" className="personal-icon" aria-hidden="true" fill="currentColor">
                  <path d="M16 2L1 9l15 7 13.1-6.11V18h2V7.97L16 2zM3.46 9L16 4.31 28.54 9 16 13.69 3.46 9zM6 13.8v7.45l10 4.67 10-4.67v-7.45l-10 4.67-10-4.67z" />
                </svg>
                <span>Where I went to school: NICMAR GOA</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="host-section-right">
            <h3 className="right-col-title">Co-Hosts</h3>
            <div className="co-hosts-grid">
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Sharath" className="co-host-avatar" />
                <span className="co-host-name">Sharath</span>
              </div>
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="Aman Dev Pahwa" className="co-host-avatar" />
                <span className="co-host-name">Aman Dev Pahwa</span>
              </div>
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Maria Karen Priyanka" className="co-host-avatar" />
                <span className="co-host-name">Maria Karen Priyanka</span>
              </div>
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Simran" className="co-host-avatar" />
                <span className="co-host-name">Simran</span>
              </div>
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Pallavi" className="co-host-avatar" />
                <span className="co-host-name">Pallavi</span>
              </div>
              <div className="co-host-item">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80" alt="Sanyukta" className="co-host-avatar" />
                <span className="co-host-name">Sanyukta</span>
              </div>
            </div>

            <h3 className="right-col-title">Host details</h3>
            <div className="host-response-info">
              <p>Response rate: {host?.responseRate || '100%'}</p>
              <p>Responds {host?.responseTime || 'within an hour'}</p>
            </div>

            <button type="button" className="message-host-btn">
              Message host
            </button>

            <div className="payment-safety-box">
              <svg viewBox="0 0 32 32" className="shield-icon" aria-hidden="true">
                <path d="M16 2L4 6v10c0 7.5 12 14 12 14s12-6.5 12-14V6L16 2zM14 22h4v-2h-4v2zm0-4h4V10h-4v8z" />
              </svg>
              <p className="safety-text">
                To help protect your payment, always use Airbnb to send money and communicate with hosts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Things to Know Section */}
      <section className="details-section things-to-know-section">
        <h2 className="section-heading-22">Things to know</h2>
        <div className="things-to-know-grid">
          <div className="things-card">
            <div className="things-card-header">
              <div className="things-icon-wrapper">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="things-icon" aria-hidden="true" fill="currentColor">
                  <path d="M22 2V1h-2v1h-8V1h-2v1H4v28h24V2zm-12 2h8v2h-8zm10 24H6V10h20zm0-16H6V6h4v2h2V6h8v2h2V6h4z" />
                </svg>
              </div>
              <h3 className="things-card-title">House rules</h3>
            </div>
            <ul className="things-list">
              <li>Check-in after 4:00 p.m.</li>
              <li>Checkout before 11:00 a.m.</li>
              <li>Maximum 10 guests</li>
            </ul>
            <button type="button" className="show-more-btn">
              <span>Show more</span>
              <svg viewBox="0 0 18 18" aria-hidden="true" className="chevron-icon">
                <path d="m4.29 6.29 4.29 4.3 4.29-4.3a1 1 0 1 1 1.42 1.42l-5 5a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 1.42-1.42z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <div className="things-card">
            <div className="things-card-header">
              <div className="things-icon-wrapper">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="things-icon" aria-hidden="true" fill="currentColor">
                  <path d="M16 2L4 6v10c0 7.5 12 14 12 14s12-6.5 12-14V6L16 2zM16 28S6 22 6 16V8l10-3 10 3v8c0 6-10 12-10 12z" />
                </svg>
              </div>
              <h3 className="things-card-title">Safety & property</h3>
            </div>
            <ul className="things-list">
              <li>Carbon monoxide alarm not reported</li>
              <li>Smoke alarm installed</li>
              <li>Property includes steps</li>
            </ul>
            <button type="button" className="show-more-btn">
              <span>Show more</span>
              <svg viewBox="0 0 18 18" aria-hidden="true" className="chevron-icon">
                <path d="m4.29 6.29 4.29 4.3 4.29-4.3a1 1 0 1 1 1.42 1.42l-5 5a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 1.42-1.42z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <div className="things-card">
            <div className="things-card-header">
              <div className="things-icon-wrapper">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="things-icon" aria-hidden="true" fill="currentColor">
                  <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12zm4.29-17.71a1 1 0 0 0-1.41 0L14 15.17l-1.88-1.88a1 1 0 0 0-1.41 1.41l2.59 2.59a1 1 0 0 0 1.41 0l5.59-5.59a1 1 0 0 0 0-1.41z" />
                </svg>
              </div>
              <h3 className="things-card-title">Cancellation policy</h3>
            </div>
            <ul className="things-list">
              <li>Free cancellation for 48 hours.</li>
              <li>Review the host's full cancellation policy which applies even if you cancel for illness or disruptions caused by COVID-19.</li>
            </ul>
            <button type="button" className="show-more-btn">
              <span>Show more</span>
              <svg viewBox="0 0 18 18" aria-hidden="true" className="chevron-icon">
                <path d="m4.29 6.29 4.29 4.3 4.29-4.3a1 1 0 1 1 1.42 1.42l-5 5a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 1.42-1.42z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* More Stays Nearby Section */}
      <section className="details-section more-stays-section">
        <h2 className="section-heading-22">More stays nearby</h2>
        <div className="more-stays-grid">
          {nearbyStays.map((stay) => (
            <div key={stay.id} className="stay-card">
              <div className="stay-img-wrapper">
                <img src={stay.img} alt={stay.title} className="stay-img" />
              </div>
              <div className="stay-info">
                <h3 className="stay-title">{stay.title}</h3>
                <p className="stay-distance">{stay.distance}</p>
                <p className="stay-price"><strong>{stay.price}</strong> <span className="stay-night">night</span></p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

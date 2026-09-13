import { useState } from 'react';
import CalendarSection from './CalendarSection';
import './PropertyDetails.css';
import { WifiIcon, TVIcon, KitchenIcon, WashingMachineIcon, FreeParkingIcon, AirConditioningIcon, WorkspaceIcon, PoolIcon, PetsAllowedIcon, SecurityCamerasIcon } from './icons/AmenitiesIcons';
import AmenitiesModal from './AmenitiesModal';

export default function PropertyDetails({ listing }) {
  const { host, guestCapacity, highlights, description, amenities, ratingsBreakdown, reviews, rating, reviewCount } = listing;

  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [showAmenitiesModal, setShowAmenitiesModal] = useState(false);

  const toggleDescription = () => {
    setIsDescriptionExpanded((prev) => !prev);
  };

  const categoryIcons = {
    cleanliness: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M16 2l3.09 6.26L26 9.27l-5 4.87 1.18 6.88L16 17.77l-6.18 3.25L11 14.14 6 9.27l6.91-1.01L16 2z" />
      </svg>
    ),
    accuracy: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 26a12 12 0 1 1 12-12 12 12 0 0 1-12 12zm-1-17h2v8h-2zm0 10h2v2h-2z" />
      </svg>
    ),
    checkIn: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M26 4H6a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-2 18H8V8h16v14z" />
      </svg>
    ),
    communication: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M26 6H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4v5l6-5h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z" />
      </svg>
    ),
    location: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M16 2a10 10 0 0 0-10 10c0 7.5 10 18 10 18s10-10.5 10-18A10 10 0 0 0 16 2zm0 13a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
      </svg>
    ),
    value: (
      <svg viewBox="0 0 32 32" className="cat-icon-svg" aria-hidden="true">
        <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm1 20h-2v-2h2zm0-6h-2V8h2z" />
      </svg>
    ),
  };

  const amenityIcons = [
    <WifiIcon key="wifi" className="amenity-svg-icon" />,
    <TVIcon key="tv" className="amenity-svg-icon" />,
    <KitchenIcon key="kitchen" className="amenity-svg-icon" />,
    <WashingMachineIcon key="washer" className="amenity-svg-icon" />,
    <FreeParkingIcon key="parking" className="amenity-svg-icon" />,
    <AirConditioningIcon key="ac" className="amenity-svg-icon" />,
    <WorkspaceIcon key="workspace" className="amenity-svg-icon" />,
    <PoolIcon key="pool" className="amenity-svg-icon" />,
    <PetsAllowedIcon key="pets" className="amenity-svg-icon" />,
    <SecurityCamerasIcon key="cameras" className="amenity-svg-icon" />
  ];

  const highlightIcons = {
    workspace: <WorkspaceIcon className="highlight-svg" />,
    checkin: <svg viewBox="0 0 32 32" aria-hidden="true" className="highlight-svg" fill="currentColor"><path d="M24.33 1.67a2 2 0 0 1 2 1.85v24.81h3v2H2.67v-2h3V3.67a2 2 0 0 1 1.85-2h.15zm-4 2H7.67v24.66h12.66zm4 0h-2v24.66h2zm-7 11a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66z"></path></svg>,
    cancellation: <svg viewBox="0 0 32 32" aria-hidden="true" className="highlight-svg" fill="currentColor"><path d="M26 4H6a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-2 18H8V8h16v14z"></path></svg>
  };

  return (
    <div className="property-details-container">
      {showAmenitiesModal && (
        <AmenitiesModal onClose={() => setShowAmenitiesModal(false)} />
      )}
      {/* Upper Content Column */}
      <div className="upper-details-column">
        {/* Host Summary Section */}
        <section className="details-section host-summary-section">
          <div className="host-text-info">
            <h2 className="section-subheading">Entire villa hosted by {host.name}</h2>
            <p className="capacity-info">
              {guestCapacity.guests} guests • {guestCapacity.bedrooms} bedrooms • {guestCapacity.beds} beds • {guestCapacity.baths} baths
            </p>
          </div>
          <div className="host-avatar-wrapper">
            <img src={host.avatar} alt={host.name} className="host-avatar-img" />
            {host.superhost && (
              <span className="superhost-badge-icon" title="Superhost">
                <svg viewBox="0 0 16 16" className="badge-svg">
                  <path d="M8 0L2 4v6c0 3.8 2.6 7.3 6 8 3.4-.7 6-4.2 6-8V4L8 0z" />
                </svg>
              </span>
            )}
          </div>
        </section>

        {/* Highlights Section */}
        <section className="details-section highlights-section">
          {highlights.map((item) => (
            <div key={item.id} className="highlight-item">
              <div className="highlight-icon-wrapper">
                {highlightIcons[item.icon] || highlightIcons.workspace}
              </div>
              <div className="highlight-text">
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Description Section with Show More / Show Less */}
        <section className="details-section description-section">
          <p className="description-paragraph">{description[0]}</p>
          {isDescriptionExpanded && (
            <div className="expanded-description-paragraphs">
              {description.slice(1).map((paragraph, index) => (
                <p key={index} className="description-paragraph">
                  {paragraph}
                </p>
              ))}
              <p className="description-paragraph">
                Enjoy peaceful ocean breezes, high-speed Wi-Fi suitable for remote work, and close proximity to top Malibu dining and outdoor activities.
              </p>
            </div>
          )}
          <button type="button" className="show-more-btn" onClick={toggleDescription}>
            <span>{isDescriptionExpanded ? 'Show less' : 'Show more'}</span>
            <svg
              viewBox="0 0 18 18"
              aria-hidden="true"
              className={`chevron-icon ${isDescriptionExpanded ? 'rotated' : ''}`}
            >
              <path d="m4.29 6.29 4.29 4.3 4.29-4.3a1 1 0 1 1 1.42 1.42l-5 5a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 1.42-1.42z" fill="currentColor" />
            </svg>
          </button>
        </section>

        {/* Where You'll Sleep Section (~316 x 210px card ratio) */}
        <section id="sleep-section" className="details-section sleep-section">
          <h2 className="section-heading-22">Where you'll sleep</h2>
          <div className="sleep-cards-grid">
            <div className="sleep-card">
              <div className="sleep-card-img-wrapper">
                <img src="/images/photo2.jpg" alt="Master Bedroom" className="sleep-card-img" />
              </div>
              <h3 className="sleep-card-title">Bedroom 1</h3>
              <p className="sleep-card-desc">1 king bed</p>
            </div>
            <div className="sleep-card">
              <div className="sleep-card-img-wrapper">
                <img src="/images/photo3.jpg" alt="Guest Bedroom" className="sleep-card-img" />
              </div>
              <h3 className="sleep-card-title">Bedroom 2</h3>
              <p className="sleep-card-desc">1 queen bed</p>
            </div>
          </div>
        </section>

        {/* Amenities Section */}
        <section id="amenities-section" className="details-section amenities-section">
          <h2 className="section-heading-22">What this place offers</h2>
          <div className="amenities-grid">
            {amenities.slice(0, 10).map((item, index) => (
              <div key={index} className="amenity-card">
                <div className="amenity-svg-wrapper">
                  {amenityIcons[index]}
                </div>
                <span className="amenity-name">{item.name}</span>
              </div>
            ))}
          </div>
          <button type="button" className="secondary-outline-btn" onClick={() => setShowAmenitiesModal(true)}>
            Show all {amenities.length} amenities
          </button>
        </section>

        {/* Calendar & Availability Section */}
        <CalendarSection />
      </div>
    </div>
  );
}

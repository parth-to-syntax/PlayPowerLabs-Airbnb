import { useEffect, useState } from 'react';
import './StickySubNav.css';

export default function StickySubNav({ pricing, rating, reviewCount, onReserve }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('photos-section');

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky sub-nav after scrolling past hero gallery (~600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Scrollspy active section detector
      const sections = [
        { id: 'photos-section', offsetTop: 0 },
        { id: 'amenities-section', offsetTop: document.getElementById('amenities-section')?.offsetTop || 0 },
        { id: 'reviews-section', offsetTop: document.getElementById('reviews-section')?.offsetTop || 0 },
        { id: 'location-section', offsetTop: document.getElementById('location-section')?.offsetTop || 0 },
      ];

      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollPos >= sections[i].offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -140; // Offset for header + sticky sub-nav
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="sticky-subnav-bar" role="navigation" aria-label="Listing section navigation">
      <div className="sticky-subnav-container">
        {/* Navigation Tabs */}
        <nav className="subnav-links">
          <button
            type="button"
            className={`subnav-btn ${activeSection === 'photos-section' ? 'active' : ''}`}
            onClick={() => scrollToSection('photos-section')}
          >
            Photos
          </button>
          <button
            type="button"
            className={`subnav-btn ${activeSection === 'amenities-section' ? 'active' : ''}`}
            onClick={() => scrollToSection('amenities-section')}
          >
            Amenities
          </button>
          <button
            type="button"
            className={`subnav-btn ${activeSection === 'reviews-section' ? 'active' : ''}`}
            onClick={() => scrollToSection('reviews-section')}
          >
            Reviews
          </button>
          <button
            type="button"
            className={`subnav-btn ${activeSection === 'location-section' ? 'active' : ''}`}
            onClick={() => scrollToSection('location-section')}
          >
            Location
          </button>
        </nav>

        {/* Right CTA summary */}
        <div className="subnav-booking-info">
          <div className="subnav-price-rating">
            <span className="subnav-price"><strong>₹{(pricing?.perNight || 450).toLocaleString('en-IN')}</strong> <span className="subnav-night">night</span></span>
            <span className="subnav-rating">★ {rating.toFixed(2)} ({reviewCount})</span>
          </div>
          <button
            type="button"
            className="primary-btn subnav-reserve-btn"
            onClick={onReserve}
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}

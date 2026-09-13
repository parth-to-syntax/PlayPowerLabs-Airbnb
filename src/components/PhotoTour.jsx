import { useEffect, useRef, useState } from 'react';
import './PhotoTour.css';

export default function PhotoTour({ photos, title, onClose, onSelectPhoto, initialPhotoIndex = 0 }) {
  const modalRef = useRef(null);
  const backBtnRef = useRef(null);
  
  // Create grouped photos by category for the vertical list
  const groupedPhotos = photos.reduce((acc, photo, index) => {
    const category = photo.category || 'General';
    if (!acc[category]) acc[category] = [];
    acc[category].push({ ...photo, originalIndex: index });
    return acc;
  }, {});

  const categories = Object.keys(groupedPhotos);
  const [activeCategory, setActiveCategory] = useState(
    photos[initialPhotoIndex]?.category || categories[0] || 'General'
  );

  const getCategorySubtitle = (category) => {
    switch (category.toLowerCase()) {
      case 'living room':
        return 'Sofa · Air conditioning · Ceiling fan · TV';
      case 'bedroom':
        return 'Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi';
      case 'bathroom':
        return 'Hairdryer · Hot water · Shampoo · Shower gel';
      case 'kitchen':
        return 'Refrigerator · Microwave · Stove · Oven · Dishwasher';
      case 'exterior':
        return 'Private patio · Outdoor seating · BBQ grill · Ocean view';
      default:
        return '';
    }
  };

  // Focus management and scroll to selected photo on mount
  useEffect(() => {
    if (backBtnRef.current) {
      backBtnRef.current.focus();
    }
    
    if (initialPhotoIndex > 0) {
      setTimeout(() => {
        const photoEl = document.getElementById(`tour-photo-${initialPhotoIndex}`);
        if (photoEl) {
          photoEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [initialPhotoIndex]);

  // Trap keyboard Escape to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Handle clicking a top nav small image
  const scrollToCategory = (category) => {
    setActiveCategory(category);
    const categoryHeader = document.getElementById(`tour-category-${category}`);
    if (categoryHeader) {
      categoryHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="photo-tour-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo tour for ${title}`}
      ref={modalRef}
    >
      {/* Sticky Header Bar */}
      <header className="tour-sticky-header">
        <button
          type="button"
          ref={backBtnRef}
          className="tour-back-btn"
          onClick={onClose}
          aria-label="Close photo tour and return to listing"
        >
          <svg viewBox="0 0 32 32" className="back-icon" aria-hidden="true">
            <path d="M20 28 8 16 20 4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <h1 className="tour-header-title">Photo tour</h1>

        <div className="tour-header-actions">
          <button type="button" className="tour-action-btn" aria-label="Share">
            <svg viewBox="0 0 32 32" className="action-icon" aria-hidden="true">
              <path d="M27 18v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9M16 3v18M9 10l7-7 7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="tour-action-btn" aria-label="Save">
            <svg viewBox="0 0 32 32" className="action-icon heart-icon" aria-hidden="true">
              <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.83-4.84 2.18C16.9 4.83 15.12 4 13.32 4A6.98 6.98 0 0 0 6.32 11c0 7 7 12.27 14 17z" stroke="currentColor" strokeWidth="2.5" fill="none" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Tour Container */}
      <main className="tour-main-content">
        {/* Small Navigation Images */}
        <nav className="tour-nav-thumbnails" aria-label="Photo categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className="nav-thumb-btn"
              onClick={() => scrollToCategory(cat)}
            >
              <div className="nav-thumb-img-wrapper">
                <img src={groupedPhotos[cat][0].url} alt={cat} className="nav-thumb-img" />
              </div>
              <span className="nav-thumb-label">{cat}</span>
            </button>
          ))}
        </nav>

        <div className="tour-categories-list">
          {categories.map((cat) => (
            <div key={cat} id={`tour-category-${cat}`} className="tour-category-section">
              {/* Left Column for Category Info */}
              <div className="tour-left-column">
                <h2 className="tour-room-title">{cat}</h2>
                <p className="tour-room-subtitle">
                  {getCategorySubtitle(cat)}
                </p>
              </div>

              {/* Right Column for Gallery */}
              <div className="tour-right-column">
                {groupedPhotos[cat].map((photo, index) => (
                  <div 
                    key={photo.id} 
                    id={`tour-photo-${photo.originalIndex}`} 
                    className={`tour-gallery-item ${index === 0 ? 'main-image' : 'secondary-image'}`}
                  >
                    <button
                      type="button"
                      className="tour-photo-btn"
                      onClick={() => onSelectPhoto(photo.originalIndex)}
                      aria-label={`Open photo viewer for ${photo.caption || cat}`}
                    >
                      <img src={photo.url} alt={photo.alt || cat} className="tour-img" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

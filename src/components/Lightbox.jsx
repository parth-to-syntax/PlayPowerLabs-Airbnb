import { useEffect, useRef } from 'react';
import './Lightbox.css';

export default function Lightbox({ photos, currentIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);

  const totalPhotos = photos.length;
  const currentPhoto = photos[currentIndex] || photos[0];

  // Move focus to close button on mount
  useEffect(() => {
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, []);

  // Keyboard navigation & Escape listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, totalPhotos, onClose, onNavigate]);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + totalPhotos) % totalPhotos;
    onNavigate(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % totalPhotos;
    onNavigate(nextIndex);
  };

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer, photo ${currentIndex + 1} of ${totalPhotos}`}
    >
      {/* Lightbox Top Header Bar */}
      <header className="lightbox-header">
        <button
          type="button"
          ref={closeBtnRef}
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <svg viewBox="0 0 32 32" className="close-icon" aria-hidden="true">
            <path d="M20 28 8 16 20 4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="lightbox-title">
          Photo tour
        </div>

        <div className="lightbox-header-actions">
          <button type="button" className="lightbox-icon-btn" aria-label="Share photo">
            <svg viewBox="0 0 32 32" className="lightbox-svg-icon" aria-hidden="true">
              <path d="M27 18v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9M16 3v18M9 10l7-7 7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="lightbox-icon-btn" aria-label="Save photo">
            <svg viewBox="0 0 32 32" className="lightbox-svg-icon" aria-hidden="true">
              <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.83-4.84 2.18C16.9 4.83 15.12 4 13.32 4A6.98 6.98 0 0 0 6.32 11c0 7 7 12.27 14 17z" stroke="currentColor" strokeWidth="2.5" fill="none" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Image Stage */}
      <main className="lightbox-stage">
        {/* Previous Button */}
        <button
          type="button"
          className="nav-arrow-btn prev-btn"
          onClick={handlePrev}
          aria-label="Previous photo"
        >
          <svg viewBox="0 0 32 32" className="arrow-icon" aria-hidden="true">
            <path d="M20 28 8 16 20 4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Main Displayed Image */}
        <div className="lightbox-image-container">
          <img
            key={currentPhoto.id || currentIndex}
            src={currentPhoto.url}
            alt={currentPhoto.alt || `Photo ${currentIndex + 1}`}
            className="lightbox-active-img"
          />
          {currentPhoto.caption && (
            <p className="lightbox-image-caption">{currentPhoto.caption}</p>
          )}
        </div>

        {/* Next Button */}
        <button
          type="button"
          className="nav-arrow-btn next-btn"
          onClick={handleNext}
          aria-label="Next photo"
        >
          <svg viewBox="0 0 32 32" className="arrow-icon" aria-hidden="true">
            <path d="M12 4l12 12-12 12" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </main>

      {/* Bottom Thumbnail Strip (111.5px × 105px thumbnail preview requirement) */}
      <footer className="lightbox-thumbnail-bar" aria-label="Photo thumbnails">
        <div className="thumbnail-strip">
          {photos.map((photo, idx) => (
            <button
              key={photo.id || idx}
              type="button"
              className={`thumbnail-item-btn ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => onNavigate(idx)}
              aria-label={`Go to photo ${idx + 1}`}
            >
              <img src={photo.url} alt={photo.alt} className="strip-thumb-img" />
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}

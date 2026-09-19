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
        <div className="lightbox-header-left">
          <button
            type="button"
            className="lightbox-icon-btn grid-icon-btn"
            onClick={onClose}
            aria-label="Show all photos"
          >
            <svg viewBox="0 0 16 16" className="lightbox-svg-icon" aria-hidden="true" fill="currentColor">
              <path fillRule="evenodd" d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
            </svg>
          </button>
        </div>

        <div className="lightbox-title">
          {currentPhoto.caption || currentPhoto.category || 'Photo tour'}
        </div>

        <div className="lightbox-header-right">
          <span className="lightbox-count">{currentIndex + 1} of {totalPhotos}</span>
          
          <button
            type="button"
            ref={closeBtnRef}
            className="lightbox-icon-btn"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <svg viewBox="0 0 32 32" className="lightbox-svg-icon" aria-hidden="true">
              <path d="M24 8l-16 16M8 8l16 16" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
    </div>
  );
}

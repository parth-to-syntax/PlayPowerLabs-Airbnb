import './PhotoGallery.css';

export default function PhotoGallery({ photos, onPhotoClick, onOpenTour }) {
  if (!photos || photos.length === 0) return null;

  const heroPhoto = photos[0];
  const secondaryPhotos = photos.slice(1, 5);

  return (
    <section className="photo-gallery-section" aria-label="Property Photo Gallery">
      <div className="gallery-grid">
        {/* Main Hero Photo (560px x 494px) */}
        <div className="hero-photo-wrapper">
          <button
            type="button"
            className="gallery-photo-btn hero-btn"
            onClick={() => onPhotoClick && onPhotoClick(0)}
            aria-label={`View full image: ${heroPhoto?.caption || 'Hero photo'}`}
          >
            <img
              src={heroPhoto?.url}
              alt={heroPhoto?.alt || 'Hero listing photo'}
              className="gallery-img"
            />
          </button>
        </div>

        {/* Secondary Photos (2x2 grid, ~273px x 242px each) */}
        <div className="secondary-photos-grid">
          {secondaryPhotos.map((photo, index) => {
            const actualIndex = index + 1;
            return (
              <div key={photo.id || actualIndex} className={`secondary-photo-wrapper pos-${actualIndex}`}>
                <button
                  type="button"
                  className="gallery-photo-btn"
                  onClick={() => onPhotoClick && onPhotoClick(actualIndex)}
                  aria-label={`View image ${actualIndex + 1}: ${photo.caption || 'Property photo'}`}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt || `Photo ${actualIndex + 1}`}
                    className="gallery-img"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* "Show all photos" floating button */}
        <button
          type="button"
          className="show-all-photos-btn"
          onClick={() => onOpenTour && onOpenTour()}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="grid-icon">
            <path d="M3 1h2v2H3V1zm4 0h2v2H7V1zm4 0h2v2h-2V1zM3 5h2v2H3V5zm4 0h2v2H7V5zm4 0h2v2h-2V5zM3 9h2v2H3V9zm4 0h2v2H7V9zm4 0h2v2h-2V9zM3 13h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2z" />
          </svg>
          <span>Show all photos</span>
        </button>
      </div>
    </section>
  );
}

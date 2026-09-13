import './PropertyHeader.css';

export default function PropertyHeader({ title }) {
  return (
    <div className="property-header">
      {/* Title */}
      <h1 className="property-title">{title}</h1>

      {/* Action Controls */}
      <div className="property-header-actions-bar">
        <div className="property-actions">
          <button type="button" className="action-btn">
            <svg viewBox="0 0 32 32" className="action-icon" aria-hidden="true">
              <path d="M27 18v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9M16 3v18M9 10l7-7 7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="action-text-share">Share</span>
          </button>
          <button type="button" className="action-btn">
            <svg viewBox="0 0 32 32" className="action-icon heart-icon" aria-hidden="true">
              <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.83-4.84 2.18C16.9 4.83 15.12 4 13.32 4A6.98 6.98 0 0 0 6.32 11c0 7 7 12.27 14 17z" stroke="currentColor" strokeWidth="2.5" fill="none" />
            </svg>
            <span className="action-text-save">Save</span>
          </button>
        </div>
      </div>
    </div>
  );
}

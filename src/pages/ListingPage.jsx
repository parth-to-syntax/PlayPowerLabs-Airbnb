import { useState, useEffect } from 'react';
import Header from '../components/Header';
import StickySubNav from '../components/StickySubNav';
import PropertyHeader from '../components/PropertyHeader';
import PhotoGallery from '../components/PhotoGallery';
import PropertyDetails from '../components/PropertyDetails';
import PropertyLowerDetails from '../components/PropertyLowerDetails';
import BookingCard from '../components/BookingCard';
import PhotoTour from '../components/PhotoTour';
import Lightbox from '../components/Lightbox';
import { listingData } from '../data/listingData';
import './ListingPage.css';

export default function ListingPage() {
  const [viewMode, setViewMode] = useState('listing'); // 'listing' | 'tour' | 'lightbox'
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [previousViewMode, setPreviousViewMode] = useState('listing');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle at around the height where we want the subnav to take over
      setIsScrolled(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger Photo Tour
  const handleOpenTour = () => {
    setViewMode('tour');
  };

  // Trigger Tour from listing gallery
  const handlePhotoClickFromGallery = (index) => {
    setSelectedPhotoIndex(index);
    setPreviousViewMode('listing');
    setViewMode('tour');
  };

  // Trigger Lightbox from Photo Tour
  const handleSelectPhotoFromTour = (index) => {
    setSelectedPhotoIndex(index);
    setPreviousViewMode('tour');
    setViewMode('lightbox');
  };

  // Close Lightbox (return to previous view)
  const handleCloseLightbox = () => {
    setViewMode(previousViewMode);
  };

  // Close Photo Tour
  const handleCloseTour = () => {
    setViewMode('listing');
  };

  const handleReserve = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="listing-page-wrapper">
      {/* Conditionally render navbars so they are never visible together */}
      {!isScrolled && <Header />}
      {isScrolled && (
        <StickySubNav
          pricing={listingData.pricing}
          rating={listingData.rating}
          reviewCount={listingData.reviewCount}
          onReserve={handleReserve}
        />
      )}

      <main className="listing-main-content">
        <PropertyHeader
          title={listingData.title}
          rating={listingData.rating}
          reviewCount={listingData.reviewCount}
          isSuperhost={listingData.isSuperhost}
          location={listingData.location}
        />

        <div id="photos-section">
          <PhotoGallery
            photos={listingData.photos}
            onPhotoClick={handlePhotoClickFromGallery}
            onOpenTour={handleOpenTour}
          />
        </div>

        <div className="listing-content-grid">
          <PropertyDetails listing={listingData} />
          <BookingCard
            pricing={listingData.pricing}
            rating={listingData.rating}
            reviewCount={listingData.reviewCount}
            onReserve={handleReserve}
          />
        </div>
        <PropertyLowerDetails listing={listingData} />
      </main>

      {/* Photo Tour Full-Page Overlay */}
      {viewMode === 'tour' && (
        <PhotoTour
          photos={listingData.photos}
          title={listingData.title}
          onClose={handleCloseTour}
          onSelectPhoto={handleSelectPhotoFromTour}
          initialPhotoIndex={selectedPhotoIndex}
        />
      )}

      {/* Lightbox / Photo Viewer Overlay */}
      {viewMode === 'lightbox' && (
        <Lightbox
          photos={listingData.photos}
          currentIndex={selectedPhotoIndex}
          onClose={handleCloseLightbox}
          onNavigate={(newIndex) => setSelectedPhotoIndex(newIndex)}
        />
      )}

      {/* Custom Reserve Alert Toast */}
      {showToast && (
        <div className="custom-reserve-toast">
          You won't be charged yet
        </div>
      )}
    </div>
  );
}

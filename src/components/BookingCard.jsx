import { useState } from 'react';
import './BookingCard.css';

export default function BookingCard({ pricing, rating, reviewCount, onReserve }) {
  const [nights] = useState(5);
  const [guests, setGuests] = useState(2);
  const [checkInDate, setCheckInDate] = useState('2026-10-15');
  const [checkOutDate, setCheckOutDate] = useState('2026-10-20');

  const perNight = pricing?.perNight || 450;
  const baseTotal = perNight * nights;
  const cleaningFee = pricing?.cleaningFee || 150;
  const serviceFee = pricing?.serviceFee || 85;
  const totalBeforeTaxes = baseTotal + cleaningFee + serviceFee;

  return (
    <aside className="booking-card-wrapper" aria-label="Reservation details and booking">
      
      {/* Promo Banner Box */}
      <div className="booking-promo-box">
        <div className="promo-content">
          <svg viewBox="0 0 24 24" className="promo-tag-icon" aria-hidden="true" fill="#2b8744">
            <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.41l9 9c.36.36.86.59 1.41.59s1.05-.22 1.41-.59l7-7c.36-.36.59-.86.59-1.41s-.23-1.05-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
          </svg>
          <div className="promo-text-wrap">
            <span className="promo-title">Get 10% off your next stay.</span>
            <a href="#terms" className="promo-terms">Terms apply</a>
          </div>
        </div>
        <button type="button" className="promo-claim-btn">Claim</button>
      </div>

      {/* Main Booking Box */}
      <div className="booking-card">
        {/* Price Header */}
        <div className="booking-card-header">
          <div className="price-display">
            <span className="price-amount">₹{(pricing?.perNight || 450).toLocaleString('en-IN')}</span>
            <span className="price-unit"> night</span>
          </div>
          <div className="booking-rating-info">
            ★ {rating.toFixed(2)} ({reviewCount})
          </div>
        </div>

        {/* Input Controls Box */}
        <div className="booking-picker-box">
          <div className="dates-picker-row">
            <label className="picker-cell border-right">
              <span className="picker-label">CHECK-IN</span>
              <input
                type="text"
                value="10/18/2026"
                readOnly
                className="picker-input"
              />
            </label>
            <label className="picker-cell">
              <span className="picker-label">CHECKOUT</span>
              <input
                type="text"
                value="10/23/2026"
                readOnly
                className="picker-input"
              />
            </label>
          </div>
          <div className="guests-picker-row">
            <label className="picker-cell full-width">
              <span className="picker-label">GUESTS</span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="picker-select"
              >
                <option value={1}>1 guest</option>
                <option value={2}>2 guests</option>
                <option value={3}>3 guests</option>
                <option value={4}>4 guests</option>
              </select>
            </label>
          </div>
        </div>

        {/* Free Cancellation Banner */}
        <div className="free-cancellation-banner">
          Free cancellation before <strong>17 October</strong>
        </div>

        {/* Reserve Button */}
        <button type="button" className="reserve-submit-btn" onClick={onReserve}>
          Reserve
        </button>

        <p className="no-charge-note">You won't be charged yet</p>
      </div>

      {/* Report Listing */}
      <div className="report-listing-link">
        <button type="button" className="report-btn">
          <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="report-icon">
            <path d="M28 6H17V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v26h2v-8h11v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 16H15v-2a2 2 0 0 0-2-2H4V4h11v2a2 2 0 0 0 2 2h11v14z" />
          </svg>
          Report this listing
        </button>
      </div>
    </aside>
  );
}

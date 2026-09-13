import { useState } from 'react';
import './CalendarSection.css';

export default function CalendarSection() {
  const [selectedCheckIn, setSelectedCheckIn] = useState(15); // Oct 15
  const [selectedCheckOut, setSelectedCheckOut] = useState(20); // Oct 20

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // October 2026 (Starts on Thursday - 4 offset days)
  const octDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const octStartOffset = 4; // Thursday

  // November 2026 (Starts on Sunday - 0 offset days)
  const novDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const novStartOffset = 0; // Sunday

  const handleDayClick = (day) => {
    if (!selectedCheckIn || (selectedCheckIn && selectedCheckOut)) {
      setSelectedCheckIn(day);
      setSelectedCheckOut(null);
    } else if (day > selectedCheckIn) {
      setSelectedCheckOut(day);
    } else {
      setSelectedCheckIn(day);
      setSelectedCheckOut(null);
    }
  };

  const clearDates = () => {
    setSelectedCheckIn(null);
    setSelectedCheckOut(null);
  };

  return (
    <section id="calendar-section" className="details-section calendar-section">
      <div className="calendar-header-info">
        <h2 className="section-heading-22">
          {selectedCheckIn && selectedCheckOut
            ? `${selectedCheckOut - selectedCheckIn} nights in Malibu`
            : 'Select check-in date'}
        </h2>
        <p className="calendar-date-subtext">
          {selectedCheckIn && selectedCheckOut
            ? `Oct ${selectedCheckIn}, 2026 – Oct ${selectedCheckOut}, 2026`
            : 'Add your travel dates for exact pricing'}
        </p>
      </div>

      {/* Two-Month Calendar Grid */}
      <div className="dual-calendar-container">
        {/* Month 1: October 2026 */}
        <div className="month-calendar">
          <div className="month-header">
            <button type="button" className="month-nav-btn" aria-label="Previous month">
              ‹
            </button>
            <h3 className="month-title">October 2026</h3>
            <span className="month-nav-placeholder"></span>
          </div>
          <div className="weekdays-row">
            {daysOfWeek.map((day) => (
              <span key={day} className="weekday-label">
                {day}
              </span>
            ))}
          </div>
          <div className="days-grid">
            {Array.from({ length: octStartOffset }).map((_, idx) => (
              <span key={`empty-oct-${idx}`} className="day-cell empty"></span>
            ))}
            {octDays.map((day) => {
              const isDisabled = day < 5;
              const isCheckIn = day === selectedCheckIn;
              const isCheckOut = day === selectedCheckOut;
              const isInRange =
                selectedCheckIn &&
                selectedCheckOut &&
                day > selectedCheckIn &&
                day < selectedCheckOut;

              let cellClass = 'day-cell';
              if (isDisabled) cellClass += ' disabled';
              if (isCheckIn) cellClass += ' check-in';
              if (isCheckOut) cellClass += ' check-out';
              if (isInRange) cellClass += ' in-range';

              return (
                <button
                  key={`oct-${day}`}
                  type="button"
                  disabled={isDisabled}
                  className={cellClass}
                  onClick={() => handleDayClick(day)}
                  aria-label={`October ${day}, 2026`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Month 2: November 2026 */}
        <div className="month-calendar">
          <div className="month-header">
            <span className="month-nav-placeholder"></span>
            <h3 className="month-title">November 2026</h3>
            <button type="button" className="month-nav-btn" aria-label="Next month">
              ›
            </button>
          </div>
          <div className="weekdays-row">
            {daysOfWeek.map((day) => (
              <span key={day} className="weekday-label">
                {day}
              </span>
            ))}
          </div>
          <div className="days-grid">
            {Array.from({ length: novStartOffset }).map((_, idx) => (
              <span key={`empty-nov-${idx}`} className="day-cell empty"></span>
            ))}
            {novDays.map((day) => (
              <button
                key={`nov-${day}`}
                type="button"
                className="day-cell"
                aria-label={`November ${day}, 2026`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calendar Bottom Bar */}
      <div className="calendar-bottom-bar">
        <button type="button" className="clear-dates-btn" onClick={clearDates}>
          Clear dates
        </button>
      </div>
    </section>
  );
}

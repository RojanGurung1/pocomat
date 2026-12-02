import { useState } from "react";
import "./BookingForm.css";

const PRICE_PER_HOUR = 1600;
const OPENING_HOUR = 7;
const CLOSING_HOUR = 22; // 10:00 PM
const MAX_DURATION = 3;

const GROUND = {
  name: "Ritik Grass Ground",
  surface: "Artificial Grass",
  format: "5-a-side",
  image: "/bleh.jpg",
};

const GROUND_SPECS = [
  { label: "SURFACE", value: GROUND.surface },
  { label: "FORMAT", value: GROUND.format },
  { label: "OPENING HOURS", value: "7:00 AM – 10:00 PM" },
  { label: "HOURLY RATE", value: `Rs. ${PRICE_PER_HOUR.toLocaleString("en-IN")}` },
];

function formatHour(hour24) {
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:00 ${period}`;
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateLabel(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getCalendarDays(year, month) {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    cells.push({
      day,
      key: toDateKey(d),
    });
  }

  return cells;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const TIME_SLOTS = Array.from(
  { length: CLOSING_HOUR - OPENING_HOUR },
  (_, index) => {
    const hour = OPENING_HOUR + index;
    return {
      hour,
      label: formatHour(hour),
    };
  }
);

const TODAY = new Date();
const TODAY_KEY = toDateKey(TODAY);
const TOMORROW = new Date(TODAY);
TOMORROW.setDate(TODAY.getDate() + 1);
const TOMORROW_KEY = toDateKey(TOMORROW);

function BookingForm() {
  const [selectedDateKey, setSelectedDateKey] = useState(TODAY_KEY);
  const [viewMonth, setViewMonth] = useState({
    year: TODAY.getFullYear(),
    month: TODAY.getMonth(),
  });
  const [startHour, setStartHour] = useState(17); // Default 5:00 PM
  const [duration, setDuration] = useState(1);
  const [playerName, setPlayerName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedDateLabel = formatDateLabel(selectedDateKey);
  const calendarCells = getCalendarDays(viewMonth.year, viewMonth.month);
  const monthLabel = new Date(viewMonth.year, viewMonth.month, 1).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );
  const isCurrentMonth =
    viewMonth.year === TODAY.getFullYear() &&
    viewMonth.month === TODAY.getMonth();

  const clearFeedback = () => {
    if (error) setError("");
    if (isConfirmed) setIsConfirmed(false);
  };

  const handlePrevMonth = () => {
    if (isCurrentMonth) return;
    setViewMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setViewMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  const handleDateSelect = (dateKey) => {
    setSelectedDateKey(dateKey);
    const [y, m] = dateKey.split("-").map(Number);
    setViewMonth({ year: y, month: m - 1 });
    setError("");
    setIsConfirmed(false);
  };

  const maxAllowedDuration = Math.min(MAX_DURATION, CLOSING_HOUR - startHour);
  const endHour = startHour + duration;
  const totalPrice = duration * PRICE_PER_HOUR;

  const totalDayHours = CLOSING_HOUR - OPENING_HOUR;
  const timelineLeftPercent =
    ((startHour - OPENING_HOUR) / totalDayHours) * 100;
  const timelineWidthPercent = (duration / totalDayHours) * 100;

  const handleTimeSelect = (hour) => {
    setStartHour(hour);
    setError("");
    setIsConfirmed(false);

    const newMax = Math.min(MAX_DURATION, CLOSING_HOUR - hour);
    if (duration > newMax) {
      setDuration(newMax);
    }
  };

  const handleDecreaseDuration = () => {
    if (duration > 1) {
      setDuration(duration - 1);
      setIsConfirmed(false);
    }
  };

  const handleIncreaseDuration = () => {
    if (duration < maxAllowedDuration) {
      setDuration(duration + 1);
      setIsConfirmed(false);
    }
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();

    const trimmedName = playerName.trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (!selectedDateKey) {
      setError("Please select a booking date.");
      return;
    }

    if (endHour > CLOSING_HOUR) {
      setError("Bookings cannot extend beyond 10:00 PM.");
      return;
    }

    if (trimmedName.length < 2) {
      setError("Please enter your name or team name (at least 2 characters).");
      return;
    }

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid contact phone number.");
      return;
    }

    setError("");
    setIsConfirmed(true);
  };

  const handleNewBooking = () => {
    setIsConfirmed(false);
    setPlayerName("");
    setPhone("");
    setError("");
  };

  return (
    <section className="booking-section" id="booking">
      <div className="booking-wrapper">
        {/* SECTION HEADER */}
        <div className="booking-header">
          <div>
            <p className="booking-eyebrow">04 / RESERVE YOUR PITCH</p>
            <h2>
              BOOK YOUR <span>MATCH.</span>
            </h2>
          </div>
          <p className="booking-lead">
            Pick your day, kick-off time, and match duration. Instant price
            calculation for Ritik Grass Ground.
          </p>
        </div>

        {/* TWO-COLUMN LAYOUT: GROUND INFO ON LEFT, BOOKING FORM ON RIGHT */}
        <div className="booking-columns">
          {/* LEFT COLUMN - GROUND INFORMATION (+ SUMMARY AFTER CONFIRM) */}
          <div className="booking-left-col">
            <div className="ground-info-panel">
              <div className="ground-visual-card">
                <img
                  src={GROUND.image}
                  alt={GROUND.name}
                  loading="lazy"
                />
                <div className="ground-visual-overlay" />
                <div className="ground-visual-content">
                  <div className="ground-visual-badges">
                    <span className="ground-badge">{GROUND.format}</span>
                    <span className="ground-badge dark">{GROUND.surface}</span>
                  </div>
                  <div className="ground-visual-bottom">
                    <div>
                      <h3>{GROUND.name}</h3>
                      <p>Floodlit 5-a-side pitch · Kathmandu</p>
                    </div>
                    <div className="ground-price-pill">
                      NPR {PRICE_PER_HOUR.toLocaleString("en-IN")}
                      <span>/hr</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ground-specs-grid">
                {GROUND_SPECS.map((spec) => (
                  <div className="ground-spec" key={spec.label}>
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - BOOKING FORM OR MATCH SUMMARY */}
          <div className="booking-right-col">
            {!isConfirmed ? (
              <form
                className="booking-form-card"
                onSubmit={handleConfirmBooking}
                noValidate
              >
            {/* 1. DATE SELECTION (CALENDAR) */}
            <div className="form-block">
              <div className="block-label-row">
                <div className="block-label">01 / SELECT DATE</div>
                <div className="quick-date-pills">
                  <button
                    type="button"
                    className={`quick-pill ${
                      selectedDateKey === TODAY_KEY ? "active" : ""
                    }`}
                    onClick={() => handleDateSelect(TODAY_KEY)}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    className={`quick-pill ${
                      selectedDateKey === TOMORROW_KEY ? "active" : ""
                    }`}
                    onClick={() => handleDateSelect(TOMORROW_KEY)}
                  >
                    Tomorrow
                  </button>
                </div>
              </div>

              <div className="calendar-box" role="group" aria-label="Calendar date picker">
                <div className="calendar-header">
                  <button
                    type="button"
                    className="cal-nav-btn"
                    onClick={handlePrevMonth}
                    disabled={isCurrentMonth}
                    aria-label="Previous month"
                  >
                    ‹
                  </button>
                  <span className="cal-month-title">{monthLabel}</span>
                  <button
                    type="button"
                    className="cal-nav-btn"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                  >
                    ›
                  </button>
                </div>

                <div className="calendar-weekdays">
                  {WEEKDAYS.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>

                <div className="calendar-days">
                  {calendarCells.map((cell, idx) =>
                    cell ? (
                      <button
                        type="button"
                        key={cell.key}
                        disabled={cell.key < TODAY_KEY}
                        className={`cal-day-btn ${
                          selectedDateKey === cell.key ? "active" : ""
                        } ${cell.key === TODAY_KEY ? "today" : ""}`}
                        onClick={() => handleDateSelect(cell.key)}
                      >
                        {cell.day}
                      </button>
                    ) : (
                      <span key={`empty-${idx}`} className="cal-empty" />
                    )
                  )}
                </div>
              </div>
            </div>

            {/* 2. STARTING TIME */}
            <div className="form-block">
              <div className="block-label-row">
                <div className="block-label">
                  02 / STARTING TIME (7:00 AM – 10:00 PM)
                </div>
                <span className="slot-legend">
                  <i className="legend-dot start" /> Start
                  <i className="legend-dot span" /> Playing
                </span>
              </div>
              <div
                className="time-grid"
                role="group"
                aria-label="Select starting time"
              >
                {TIME_SLOTS.map((slot) => {
                  const isStart = startHour === slot.hour;
                  const isInRange =
                    slot.hour > startHour && slot.hour < endHour;
                  const isNight = slot.hour >= 17;

                  return (
                    <button
                      type="button"
                      key={slot.hour}
                      className={`time-btn ${isStart ? "active" : ""} ${
                        isInRange ? "in-range" : ""
                      }`}
                      onClick={() => handleTimeSelect(slot.hour)}
                    >
                      <span className="time-label">{slot.label}</span>
                      <span className="time-period">
                        {isNight ? "Floodlit" : "Daylight"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. MATCH DURATION */}
            <div className="form-block">
              <div className="block-label">03 / MATCH DURATION (1–3 HRS)</div>
              <div className="duration-control">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={handleDecreaseDuration}
                  disabled={duration <= 1}
                  aria-label="Decrease duration"
                >
                  −
                </button>

                <div className="duration-display">
                  <strong>
                    {duration} {duration === 1 ? "Hour" : "Hours"}
                  </strong>
                  <span>
                    {formatHour(startHour)} – {formatHour(endHour)}
                  </span>
                </div>

                <button
                  type="button"
                  className="stepper-btn"
                  onClick={handleIncreaseDuration}
                  disabled={duration >= maxAllowedDuration}
                  aria-label="Increase duration"
                >
                  +
                </button>
              </div>
              {maxAllowedDuration < MAX_DURATION && (
                <p className="duration-hint">
                  Max {maxAllowedDuration}{" "}
                  {maxAllowedDuration === 1 ? "hour" : "hours"} available from{" "}
                  {formatHour(startHour)} (closes 10:00 PM).
                </p>
              )}
            </div>

            {/* 4. PLAYER DETAILS */}
            <div className="form-block">
              <div className="block-label">04 / PLAYER DETAILS</div>
              <div className="player-inputs">
                <div className="input-field">
                  <label htmlFor="booking-player-name">Your Name / Team</label>
                  <input
                    id="booking-player-name"
                    type="text"
                    placeholder="e.g. Ritik United"
                    value={playerName}
                    onChange={(e) => {
                      setPlayerName(e.target.value);
                      clearFeedback();
                    }}
                    required
                  />
                </div>

                <div className="input-field">
                  <label htmlFor="booking-player-phone">Phone Number</label>
                  <input
                    id="booking-player-phone"
                    type="tel"
                    placeholder="98XXXXXXXX"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFeedback();
                    }}
                    required
                  />
                </div>
              </div>
            </div>

            {error && (
              <p className="booking-error" role="alert">
                {error}
              </p>
            )}

              <button type="submit" className="form-confirm-btn">
                CONFIRM BOOKING — Rs. {totalPrice.toLocaleString("en-IN")}{" "}
                <span>↗</span>
              </button>
            </form>
            ) : (
              <aside className="match-summary-panel" aria-label="Your Match Summary">
              <div className="summary-visual-banner">
                <img src={GROUND.image} alt={GROUND.name} loading="lazy" />
                <div className="summary-visual-scrim" />
                <div className="summary-top">
                  <span className="summary-eyebrow">BOOKING CONFIRMED</span>
                  <h3>YOUR MATCH SUMMARY</h3>
                </div>
              </div>

              <div className="summary-timeline">
                <div className="timeline-header">
                  <span>MATCH WINDOW</span>
                  <strong>
                    {formatHour(startHour)} – {formatHour(endHour)}
                  </strong>
                </div>
                <div className="timeline-track">
                  <div
                    className="timeline-fill"
                    style={{
                      left: `${timelineLeftPercent}%`,
                      width: `${timelineWidthPercent}%`,
                    }}
                  />
                </div>
                <div className="timeline-scale">
                  <span>7 AM</span>
                  <span>12 PM</span>
                  <span>5 PM</span>
                  <span>10 PM</span>
                </div>
              </div>

              <div className="summary-rows">
                {[
                  ["Player / Team", playerName.trim()],
                  ["Phone", phone.trim()],
                  ["Ground", GROUND.name],
                  ["Surface & Format", `${GROUND.surface} · ${GROUND.format}`],
                  ["Booking Date", selectedDateLabel],
                  ["Starting Time", formatHour(startHour)],
                  ["Ending Time", formatHour(endHour)],
                  ["Duration", `${duration} ${duration === 1 ? "Hour" : "Hours"}`],
                  ["Hourly Price", `Rs. ${PRICE_PER_HOUR.toLocaleString("en-IN")}`],
                ].map(([label, value]) => (
                  <div className="summary-row" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>

              <div className="summary-total-box">
                <div>
                  <span>TOTAL PRICE</span>
                  <p>
                    Rs. {PRICE_PER_HOUR.toLocaleString("en-IN")} × {duration}{" "}
                    {duration === 1 ? "hour" : "hours"}
                  </p>
                </div>
                <div className="summary-total-amount">
                  Rs. {totalPrice.toLocaleString("en-IN")}
                </div>
              </div>

              <div className="summary-confirmed-box" role="status">
                <span className="confirmed-pill">PROTOTYPE REQUEST SAVED</span>
                <p>
                  Thanks, <strong>{playerName.trim()}</strong>! Your{" "}
                  <strong>{duration}-hour</strong> request for{" "}
                  <strong>{selectedDateLabel}</strong> at{" "}
                  <strong>{formatHour(startHour)}</strong> is ready.
                </p>
                <div className="summary-actions">
                  <button
                    type="button"
                    className="confirm-booking-btn secondary"
                    onClick={() => setIsConfirmed(false)}
                  >
                    ← EDIT BOOKING
                  </button>
                  <button
                    type="button"
                    className="confirm-booking-btn"
                    onClick={handleNewBooking}
                  >
                    BOOK ANOTHER
                  </button>
                </div>
              </div>

                <p className="prototype-notice">
                  <strong>Prototype Notice:</strong> This is a front-end booking
                  prototype. Actual booking confirmation and real-time court
                  availability checking require a backend server.
                </p>
              </aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingForm;

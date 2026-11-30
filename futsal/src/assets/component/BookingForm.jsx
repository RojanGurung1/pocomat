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
  image: "/ground.jpeg",
};

function formatHour(hour24) {
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:00 ${period}`;
}

function getNextSevenDays() {
  const days = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const dayNum = String(d.getDate()).padStart(2, "0");

    days.push({
      id: `${year}-${month}-${dayNum}`,
      dayShort:
        i === 0
          ? "Today"
          : i === 1
            ? "Tomorrow"
            : d.toLocaleDateString("en-US", { weekday: "short" }),
      dateNum: d.getDate(),
      monthShort: d.toLocaleDateString("en-US", { month: "short" }),
      fullLabel: d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    });
  }

  return days;
}

const NEXT_7_DAYS = getNextSevenDays();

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

function BookingForm() {
  const [selectedDateId, setSelectedDateId] = useState(NEXT_7_DAYS[0].id);
  const [startHour, setStartHour] = useState(17); // Default 5:00 PM
  const [duration, setDuration] = useState(1);
  const [playerName, setPlayerName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedDate =
    NEXT_7_DAYS.find((day) => day.id === selectedDateId) || NEXT_7_DAYS[0];

  const maxAllowedDuration = Math.min(MAX_DURATION, CLOSING_HOUR - startHour);
  const endHour = startHour + duration;
  const totalPrice = duration * PRICE_PER_HOUR;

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

    if (!selectedDate) {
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
          <p className="booking-eyebrow">04 / RESERVE YOUR PITCH</p>
          <h2>
            BOOK YOUR <span>MATCH.</span>
          </h2>
          <p className="booking-lead">
            Pick your day, kick-off time, and match duration. Instant price
            calculation for Ritik Grass Ground.
          </p>
        </div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="booking-columns">
          {/* LEFT COLUMN - BOOKING FORM */}
          <form
            className="booking-form-card"
            onSubmit={handleConfirmBooking}
            noValidate
          >
            {/* 1. GROUND INFORMATION */}
            <div className="form-block">
              <div className="block-label">01 / GROUND INFORMATION</div>
              <div className="ground-card">
                <div className="ground-image-wrap">
                  <img
                    src={GROUND.image}
                    alt={GROUND.name}
                    loading="lazy"
                  />
                </div>
                <div className="ground-meta">
                  <span className="ground-badge">{GROUND.format}</span>
                  <h3>{GROUND.name}</h3>
                  <p>
                    Surface: <strong>{GROUND.surface}</strong>
                  </p>
                  <p className="ground-rate-tag">
                    NPR {PRICE_PER_HOUR.toLocaleString("en-IN")} / hour
                  </p>
                </div>
              </div>
            </div>

            {/* 2. DATE SELECTION (NEXT 7 DAYS) */}
            <div className="form-block">
              <div className="block-label">02 / SELECT DATE (NEXT 7 DAYS)</div>
              <div className="date-grid" role="group" aria-label="Select date">
                {NEXT_7_DAYS.map((day) => (
                  <button
                    type="button"
                    key={day.id}
                    className={`date-btn ${
                      selectedDateId === day.id ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedDateId(day.id);
                      setError("");
                      setIsConfirmed(false);
                    }}
                  >
                    <span className="date-day">{day.dayShort}</span>
                    <span className="date-num">{day.dateNum}</span>
                    <span className="date-month">{day.monthShort}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. TIME SELECTION */}
            <div className="form-block">
              <div className="block-label">
                03 / STARTING TIME (7:00 AM – 10:00 PM)
              </div>
              <div
                className="time-grid"
                role="group"
                aria-label="Select starting time"
              >
                {TIME_SLOTS.map((slot) => (
                  <button
                    type="button"
                    key={slot.hour}
                    className={`time-btn ${
                      startHour === slot.hour ? "active" : ""
                    }`}
                    onClick={() => handleTimeSelect(slot.hour)}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. DURATION SELECTION */}
            <div className="form-block">
              <div className="block-label">04 / MATCH DURATION (1–3 HOURS)</div>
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
                  {formatHour(startHour)} (club closes at 10:00 PM).
                </p>
              )}
            </div>

            {/* 5. PLAYER DETAILS */}
            <div className="form-block">
              <div className="block-label">05 / PLAYER DETAILS</div>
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
                      if (error) setError("");
                      if (isConfirmed) setIsConfirmed(false);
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
                      if (error) setError("");
                      if (isConfirmed) setIsConfirmed(false);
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
          </form>

          {/* RIGHT COLUMN - YOUR MATCH SUMMARY */}
          <aside className="match-summary-panel" aria-label="Your Match Summary">
            <div className="summary-top">
              <span className="summary-eyebrow">LIVE SUMMARY</span>
              <h3>YOUR MATCH SUMMARY</h3>
            </div>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Ground</span>
                <strong>{GROUND.name}</strong>
              </div>
              <div className="summary-row">
                <span>Surface &amp; Format</span>
                <strong>
                  {GROUND.surface} · {GROUND.format}
                </strong>
              </div>
              <div className="summary-row">
                <span>Booking Date</span>
                <strong>{selectedDate.fullLabel}</strong>
              </div>
              <div className="summary-row">
                <span>Starting Time</span>
                <strong>{formatHour(startHour)}</strong>
              </div>
              <div className="summary-row">
                <span>Ending Time</span>
                <strong>{formatHour(endHour)}</strong>
              </div>
              <div className="summary-row">
                <span>Duration</span>
                <strong>
                  {duration} {duration === 1 ? "Hour" : "Hours"}
                </strong>
              </div>
              <div className="summary-row">
                <span>Hourly Price</span>
                <strong>Rs. {PRICE_PER_HOUR.toLocaleString("en-IN")}</strong>
              </div>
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

            {isConfirmed ? (
              <div className="summary-confirmed-box" role="status">
                <span className="confirmed-pill">PROTOTYPE REQUEST SAVED</span>
                <p>
                  Thanks, <strong>{playerName.trim()}</strong>! Your{" "}
                  <strong>{duration}-hour</strong> request for{" "}
                  <strong>{selectedDate.fullLabel}</strong> at{" "}
                  <strong>{formatHour(startHour)}</strong> is ready.
                </p>
                <button
                  type="button"
                  className="confirm-booking-btn secondary"
                  onClick={handleNewBooking}
                >
                  BOOK ANOTHER MATCH
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="confirm-booking-btn"
                onClick={handleConfirmBooking}
              >
                CONFIRM BOOKING <span>↗</span>
              </button>
            )}

            <p className="prototype-notice">
              <strong>Prototype Notice:</strong> This is a front-end booking
              prototype. Actual booking confirmation and real-time court
              availability checking require a backend server.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default BookingForm;

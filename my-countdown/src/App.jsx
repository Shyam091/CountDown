import React, { useState, useEffect, useRef } from 'react';
import './App.css';

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [started, setStarted] = useState(false);
  const tickSound = useRef(new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'));

  useEffect(() => {
    if (!started) return;

    const targetDate = new Date('March 14, 2026 06:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
      } else {
        tickSound.current.play().catch(() => {});
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [started]);

  return (
    <div className="main-container">
      {!started ? (
      <button className="start-btn" onClick={() => setStarted(true)}>
  PRESS ME TO INITIATE MISSION ASSIGNED BY SHYAM
</button>
      ) : (
        <div className="countdown-wrapper">
          <h1>THE COUNTDOWN IS ON</h1>
          <p>15 days of planning. 0 days left to wait. Let's go.</p>
          <div className="timer-grid">
            <div className="segment"><span className="number">{timeLeft.days}</span>Days</div>
            <div className="segment"><span className="number">{timeLeft.hours}</span>Hrs</div>
            <div className="segment"><span className="number">{timeLeft.minutes}</span>Min</div>
            <div className="segment"><span className="number">{timeLeft.seconds}</span>Sec</div>
          </div>
        </div>
      )}
    </div>
  );
}
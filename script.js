import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  // Set the target date: March 14, 2026, 06:00:00
  const targetDate = new Date('March 14, 2026 06:00:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div style={styles.container}>
      <h1>Countdown to March 14, 2026</h1>
      <div style={styles.timer}>
        <div style={styles.segment}><span>{timeLeft.days}</span> Days</div>
        <div style={styles.segment}><span>{timeLeft.hours}</span> Hours</div>
        <div style={styles.segment}><span>{timeLeft.minutes}</span> Min</div>
        <div style={styles.segment}><span>{timeLeft.seconds}</span> Sec</div>
      </div>
    </div>
  );
};

const styles = {
  container: { textAlign: 'center', fontFamily: 'Arial, sans-serif', marginTop: '50px' },
  timer: { display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '1.5rem' },
  segment: { display: 'flex', flexDirection: 'column', fontWeight: 'bold' }
};

export default CountdownTimer;
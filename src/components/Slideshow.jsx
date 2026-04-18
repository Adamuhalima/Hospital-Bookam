import React, { useState, useEffect } from 'react';
import './Slideshow.css';

const images = [
  // Hospital exterior
  'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1500&q=80',
  // Professional doctor portrait
  'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1500&q=80',
  // Nurse with patient
  'https://images.unsplash.com/photo-1511174511562-5f97f4f4e0c8?auto=format&fit=crop&w=1500&q=80',
  // Hospital team
  'https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=1500&q=80',
  // Doctor and nurse in hospital
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=1500&q=80',
];

function Slideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slideshow-container">
      {images.map((img, idx) => (
        <img
          key={img}
          src={img}
          alt="Hospital professionals"
          className={`slide${idx === current ? ' active' : ''}`}
        />
      ))}
      <div className="slideshow-dots">
        {images.map((_, idx) => (
          <span key={idx} className={idx === current ? 'dot active' : 'dot'}></span>
        ))}
      </div>
    </div>
  );
}

export default Slideshow;

import React, { useState } from 'react';
import './HeroSlider.css';
import bgImage from '../images/hero-bg.jpg';

const slides = [
  {
    title: 'RIFTI FILM SCHOOL',
    text: 'Your Gateway to Mastering the Art of Cinema.',
   
  },
  /* {
    title: 'Delicious Burgers',
    text: 'Tasty, juicy, and cooked to perfection — our burgers will leave you craving more!',
    button: 'Order Now',
  },
  {
    title: 'Crispy Fries & More',
    text: 'Golden crispy fries with every meal. Experience the perfect side to your burger!',
    button: 'Order Now',
  }, */
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="hero-slider"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay">
        <div key={activeIndex} className="slider-content slide-in-right">
          <h1>{slides[activeIndex].title}</h1>
          <p>{slides[activeIndex].text}</p>
          <button>{slides[activeIndex].button}</button>
        </div>

        <div className="dots">
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;

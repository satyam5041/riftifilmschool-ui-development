import React from "react";
import "./HeroSection.css";
import bannerImg from "../../images/about-us.webp";

const HeroSection = () => {
  return (
    <div className="hero-section" style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="hero-overlay">
        <h1>ABOUT US</h1>
        <h2>Lights, Camera, Action!</h2>
        <p>Your Story Deserves to Be Told</p>
      </div>
    </div>
  );
};

export default HeroSection;

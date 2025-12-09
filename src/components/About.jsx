import React from "react";
import "./AboutSection.css";

const AboutSection = ({ title, description, image }) => {
  return (
    <div className="about-wrapper">
      <div className="about-left">
        <img src={image} alt="about" />
      </div>

      <div className="about-right">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default AboutSection;

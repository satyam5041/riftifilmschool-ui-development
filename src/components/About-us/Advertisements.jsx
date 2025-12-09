import React from "react";
import "./Advertisements.css";

const logos = [
  "kfc.webp",
  "subway.webp",
  "pennzoil.webp",
  "domin.webp",
  /* 
  "pizzahut.png",
  "ballpark.png",
  "subway.png",
  "gillette.png",
  "garnier.png",
  "loreal.png",
  "dominos.png",
  "oreo.png",
  "nba.png",
  "nike.png",
  "mcdonalds.png",
  "emirates.png",
  "coors.png",
  "audi.png",
  "ford.png",
  "landrover.png",
  "kia.png",
  "volvo.png" */
];

// Duplicate logos for smooth infinite loop
const duplicated = [...logos, ...logos];

const Advertisements = () => {
  return (
    <div className="ads-marquee-section">

      <h2 className="ads-title">ADVERTISEMENTS</h2>
      <p className="ads-subtitle">
        We are proud of our industry expertise and hiring partners, which include some of the biggest names in the industry.
      </p>

      {/* Row 1 → moves left */}
      <div className="marquee marquee-left">
        <div className="marquee-track">
          {duplicated.map((logo, index) => (
            <img key={index} src={require(`../../images/${logo}`)} alt="" />

          ))}
        </div>
      </div>

      {/* Row 2 → moves right */}
      <div className="marquee marquee-right">
        <div className="marquee-track">
          {duplicated.map((logo, index) => (
            <img key={index} src={require(`../../images/${logo}`)}  alt="" />
          ))}
        </div>
      </div>
      <h2 className="ads-title">RIFTI Values</h2>
        <p className="ads-subtitle">
        We value creativity, collaboration, integrity, and innovation, fostering an inclusive environment where aspiring filmmakers can thrive, share diverse perspectives, and push the boundaries of storytelling in the film industry. Filmmaking is a beautiful blend of passion, imagination, and the power to tell impactful stories. Our expert trainers, seasoned professionals in their fields, confidently lead students through every aspect of filmmaking to ensure they achieve their goals.
      </p>

    </div>
  );
};

export default Advertisements;

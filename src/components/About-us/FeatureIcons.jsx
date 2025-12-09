import React from "react";
import "./FeatureIcons.css";
import { FaVideo, FaGlasses, FaBullseye, FaTheaterMasks } from "react-icons/fa";

const iconsData = [
  {
    icon: <FaVideo size={60} />,
    title: "OUR DIRECTORS",
    desc: "Lorem ipsum dolor sit amet, consec tur adipisicing elit, sed do."
  },
  {
    icon: <FaGlasses size={60} />,
    title: "TV SHOWS",
    desc: "Lorem ipsum dolor sit amet, consec tur adipisicing elit, sed do."
  },
  {
    icon: <FaBullseye size={60} />,
    title: "FILM AWARDS",
    desc: "Lorem ipsum dolor sit amet, consec tur adipisicing elit, sed do."
  },
  {
    icon: <FaTheaterMasks size={60} />,
    title: "FILM FESTIVALS",
    desc: "Lorem ipsum dolor sit amet, consec tur adipisicing elit, sed do."
  },
];

const FeatureIcons = () => {
  return (
    <div className="feature-icons-section">
      {iconsData.map((item, index) => (
        <div className="feature-item" key={index}>
          {item.icon}
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default FeatureIcons;

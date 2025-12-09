import React from "react";
import "./CEOSection.css";

import ceoImg from "../../images/image3.jpg";
import deanImg from "../../images/image4.jpg";

const CEOSection = () => {
  return (
    <section className="ceo-section">
      <div className="ceo-content">
        <h1>CEO and Dean: Leading with Excellence</h1>

        <p>
          At <strong>Rifi Film School</strong>, we are proud to have a team of passionate filmmakers,
          educators, and industry professionals dedicated to providing our
          students with the best learning experience possible.
        </p>
      </div>

      <div className="ceo-gallery">
        <div className="ceo-card">
          <img src={ceoImg} alt="CEO" />
          <div className="overlay">
            <h3>Suresh Kumar</h3>
            <span>(CEO)</span>
          </div>
        </div>

        <div className="ceo-card">
          <img src={deanImg} alt="Dean" />
          <div className="overlay">
            <h3>Priya Rathod</h3>
            <span>(Dean)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CEOSection;

import React from "react";
import "./Experience.css";
import bgImage from "../../images/about-us.webp";

const Experience = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div
        className="mv-hero"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="mv-overlay"></div>

        <div className="mv-content">
          <h2 className="mv-heading">
            3+ Years of Experience In Films & Videos
          </h2>

          <p className="mv-paragraph">
            RIFTI (Rotomaker International Film & Television Institute) was
            founded in 2020 in Hyderabad. We believe that every great
            filmmaker begins with a dream. Our academy is committed to
            fostering aspiring artists and storytellers who aspire to leave
            their mark on the film industry.
          </p>
        </div>
      </div>

      {/* TEXT BELOW IMAGE */}
      <div className="mv-below-text">
        <p>
          At RIFTI, our hands-on approach features masterclasses with industry
          veterans, practical workshops, and training to fully prepare our
          students for the demands of the film industry. Our diverse curriculum
          covers all aspects of filmmaking, empowering students to confidently
          evolve into skilled professionals who are primed to conquer the
          dynamic world of cinema.
        </p>
      </div>
    </>
  );
};

export default Experience;

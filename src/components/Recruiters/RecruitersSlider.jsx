import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./RecruitersSlider.css";

import logo1 from "../../images/roto.webp";
import logo2 from "../../images/glo.webp";
import logo3 from "../../images/mike.webp";
import logo4 from "../../images/meta.webp";
import logo5 from "../../images/avg.webp";
import logo6 from "../../images/digital.webp";

const RecruitersSlider = () => {
  const logos = [logo1, logo2, logo3, logo4,logo5,logo6];

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="recruiters-wrapper">
      <h2 className="recruiters-title">Our Top Recruiters</h2>

      <div className="recruiters-slider-container">
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div className="recruiter-logo-box" key={index}>
              <img src={logo} alt="Recruiter Logo" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default RecruitersSlider;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import "./AwardsSlider.css";

const AwardsSlider = ({ items, effect = "slide" }) => {
  return (
    <div className="awards-wrapper">
      <h2 className="title">Awards</h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={30}
        slidesPerView={3}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        effect={effect} // "slide" or "fade"
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="award-card">
              <img src={item.image} alt={item.title} />

              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AwardsSlider;

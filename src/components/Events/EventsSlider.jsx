import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ReactPlayer from "react-player";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./EventsSlider.css";

const EventsSlider = ({ videos }) => {
  const [openVideo, setOpenVideo] = useState(null);

  return (
    <>
      <div className="events-wrapper">
        <h2 className="events-title">EVENTS</h2>

        <Swiper
          slidesPerView={3}
          spaceBetween={25}
          navigation
          pagination={{ clickable: true }}
          modules={[Navigation, Pagination]}
          className="events-slider"
        >
          {videos.map((video, idx) => (
            <SwiperSlide key={idx}>
              <div className="video-card" onClick={() => setOpenVideo(video.url)}>
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt="event-thumbnail"
                />
                <div className="play-btn">&#9658;</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* POPUP VIDEO PLAYER */}
      {openVideo && (
        <div className="video-popup" onClick={() => setOpenVideo(null)}>
          <div className="video-box" onClick={(e) => e.stopPropagation()}>
            <ReactPlayer url={openVideo} controls width="100%" height="100%" />
          </div>
        </div>
      )}
    </>
  );
};

export default EventsSlider;

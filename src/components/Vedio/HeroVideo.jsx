import React from "react";
import YouTube from "react-youtube";
import "./herovedio.css";


const HeroVideo = () => {
  const videoId = "DatkwQSwgLo";

  const opts = {
    playerVars: {
      autoplay: 1,
      loop: 1,
      controls: 0,
      mute: 1,
      modestbranding: 1,
      showinfo: 0,
      rel: 0,
      fs: 0,
      playlist: "DatkwQSwgLo", // needed for looping
    },
  };

  return (
    <div className="hero-container">
      <div className="video-background">
        <YouTube videoId={videoId} opts={opts} className="youtube-iframe" />
      </div>

      <div className="overlay"></div>

      <div className="hero-text">
        <h1>RIFTI FILM SCHOOL</h1>
        <p>Your Gateway to Mastering the Art of Cinema</p>
      </div>
    </div>
  );
};

export default HeroVideo;

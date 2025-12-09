import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./StudentsProjects.css";

import award3 from "../../images/placeholder.jpg";

const projects = [
  {
    title: "Save Power",
    subtitle: "Student Work",
    description:
      "“Save Power” PSA by Venkat Prasad & Chaitanya – A Message of Conservation!",
    image: award3,
    youtube: "https://www.youtube.com/watch?v=xxxx",
  },
  {
    title: "RIP",
    subtitle: "Student Work",
    description:
      "RIP is a revenge drama about a person's revenge against a girl who cheated.",
    image: award3,
    youtube: "https://www.youtube.com/watch?v=xxxx",
  },
  {
    title: "Google",
    subtitle: "Student Work",
    description:
      "Latest Telugu Short film Google – Directed by S Kalam Basha.",
    image: award3,
    youtube: "https://www.youtube.com/watch?v=xxxx",
  },
  {
    title: "Mindsets",
    subtitle: "Student Work",
    description:
      "Latest Telugu Short film Google – Directed by S Kalam Basha.",
    image: award3,
    youtube: "https://www.youtube.com/watch?v=xxxx",
  },
];

const StudentsProjects = () => {
  return (
    <section className="students-projects">
      <div className="projects-container">
        {/* LEFT SIDE TEXT */}
        <div className="left-text">
          <h4 className="tag">RIFTI</h4>
          <h1 className="title">
            Students <br /> Projects
          </h1>

          <p className="intro-text">
            Welcome to our calendar of NFTS events! Here you will find our
            upcoming events that you can register to attend including our online
            Open Days.
          </p>
        </div>

        {/* RIGHT SIDE SLIDER */}
        <div className="right-slider">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={40}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            className="projects-slider"
          >
            {projects.map((p, index) => (
              <SwiperSlide key={index}>
                <div className="project-card">
                  <img src={p.image} alt={p.title} className="project-image" />

                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-subtitle">{p.subtitle}</p>

                  <p className="project-description">
                    {p.description.length > 90
                      ? p.description.slice(0, 90) + "..."
                      : p.description}
                  </p>

                  <a href={p.youtube} target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-youtube youtube-icon"></i>
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default StudentsProjects;

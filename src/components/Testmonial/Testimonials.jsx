import React from "react";
import "./Testimonials.css";

import user1 from "../../images/ceo-back.webp";
import user2 from "../../images/ceo-back.webp";
import user3 from "../../images/ceo-back.webp";

const testimonials = [
  {
    text: `Joining RIFTI was one of the best decisions I've ever made. The Filmmaking course not only honed my technical skills but also expanded my creative vision through hands-on experience. The faculty here is incredibly supportive, providing real-world insights and guidance that prepared me for the film industry.`,
    name: "Abhi Abhishek",
    image: user1,
  },
  {
    text: `I enrolled in the editing course at RIFTI with little prior experience, and I left with a strong foundation and a deep understanding of the craft. The course was well-structured, balancing theory with practical exercises. The faculty was always available for support. I now feel well-prepared for real-world editing projects.`,
    name: "SaiKumar",
    image: user2,
  },
  {
    text: `RIFTI is the best film school in Hyderabad with excellent classrooms and infrastructure. The curriculum covered both technical and creative aspects of photography. The assignments were designed to challenge us and push our boundaries.`,
    name: "Nazeer Shaik",
    image: user3,
  },
  {
    text: `The faculty at RIFTI is incredibly supportive, and the library is stocked with the latest books on film, providing a wealth of knowledge. The campus is also a secure and welcoming place to learn. I had the opportunity to attend various workshops and seminars, and the events organized by RIFTI are truly outstanding.....`,
    name: "Sanjana",
    image: user3,
  },
  {
    text: `RIFTI helped me find my passion for acting and encouraged me to go beyond what I thought I could do. The acting course was tough, but it was also very rewarding. The teachers care about helping each student grow. They didn’t just teach me the skills I needed, but also the discipline and hard work it.....`,
    name: "Madhu Gandikota",
    image: user3,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">OUR TESTIMONIALS</h2>
      <h3 className="testimonials-subtitle">What people’s say</h3>

      <p className="testimonials-desc">
        Our students tackle real-world projects, from concept to completion,
        honing their skills in hands-on environments. Their work showcases
        creativity and technical excellence, preparing them for industry success.
      </p>

      <div className="testimonials-container">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="testimonial-text">"{item.text}"</p>

            <div className="testimonial-user">
              <img src={item.image} alt={item.name} />
              <a className="user-name">{item.name}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

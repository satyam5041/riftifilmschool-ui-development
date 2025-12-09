import React from "react";
import "./CoursesGrid.css";

const CoursesGrid = ({ courses }) => {
  return (
    <div className="courses-wrapper">
      <h2 className="page-title">
        What are you interested in? See which courses we have to offer in your chosen field of study
      </h2>

      <div className="courses-grid">
        {courses.map((item, index) => (
          <div className="course-card" key={index}>
            <div className="img-box">
              <img src={item.image} alt={item.title} className="course-img" />
            </div>

            <h3 className="course-title">{item.title}</h3>

            <p className="course-desc">{item.description}</p>

            <button className="btn-yellow">Know More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesGrid;

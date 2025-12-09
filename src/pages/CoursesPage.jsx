import React from "react";
import CoursesGrid from "../components/CoursesGrid";

import img1 from "../images/image3.jpg";
import img2 from "../images/image4.jpg";
import img3 from "../images/image3.jpg";
import img4 from "../images/image4.jpg";
import img5 from "../images/image3.jpg";
import img6 from "../images/image4.jpg";

const courses = [
  {
    title: "Direction",
    image: img1,
    description:
      "Direction is the creative process that guides actors, crew, and every detail to create a harmonious masterpiece."
  },
  {
    title: "Acting",
    image: img2,
    description:
      "Acting is the art of bringing characters to life through expressions, emotion, and imagination."
  },
  {
    title: "Editing",
    image: img3,
    description:
      "Editing is the art of shaping raw media into a polished masterpiece by arranging and modifying content."
  },
  {
    title: "Cinematography",
    image: img4,
    description:
      "Cinematography captures visually compelling images using cameras, lighting, and framing."
  },
  {
    title: "Photography",
    image: img5,
    description:
      "Photography captures light to create images that evoke emotions and tell stories."
  },
  {
    title: "Script Writing",
    image: img6,
    description:
      "Scriptwriting is the craft of creating written material for movies, shows, and performances."
  }
];

const CoursesPage = () => {
  return <CoursesGrid courses={courses} />;
};

export default CoursesPage;

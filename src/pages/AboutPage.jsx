import React from "react";
import AboutSection from "../components/About";
import RegisterForm from "../components/RegisterForm/RegisterForm";
import aboutImg from '../images/image3.jpg';

const AboutPage = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-around" }}>
      <AboutSection
        title="ABOUT US"
        description="RIFTI is a top Film Academy dedicated to training the next generation of filmmakers, storytellers, and creative visionaries. We focus on equipping students with the skills, knowledge, and experience needed to succeed in the film and media industry. Our experienced instructors offer personalized guidance and mentorship, covering all aspects through practical training, allowing students to work on real projects to gain confidence in their craft. We encourage students to experiment, innovate, and push creative boundaries."
        image={aboutImg}
      />

      <RegisterForm />
    </div>
  );
};

export default AboutPage;

import React from "react";
import FeatureIcons from "../components/About-us/FeatureIcons";
import HeroSection from '../components/About-us/HeroSection';
import MissionVision from '../components/About-us/MissionVision';
import RegisterForm from "../components/RegisterForm/RegisterForm";
import Experience from "../components/About-us/Experience";
import Advertisements from "../components/About-us/Advertisements";
import CertificateSection from "../components/Courses/CertificateSection";
import CareerSection from "../components/Courses/CareerSection";

const AboutUsPage = () => {
  return (
    <>
      <HeroSection />
      <FeatureIcons />
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        <MissionVision/>
        <RegisterForm />
      </div>
     <Experience />
     <Advertisements />
     <CareerSection />
     <CertificateSection />
     
    </>
  );
};

export default AboutUsPage;

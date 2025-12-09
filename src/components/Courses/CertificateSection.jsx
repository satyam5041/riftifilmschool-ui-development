import React from "react";
import "./CertificateSection.css";
import certificateImg from "../../images/certification.webp"; // change path

const CertificateSection = () => {
  return (
    <section className="certificate-section">
      <h2 className="title">Certificate of Completion</h2>

      <div className="content-wrapper">
        <div className="left">
          <p>
            Certification from RIFTI is a significant milestone that embodies
            hard work, dedication, and passion for the art of filmmaking. This
            certificate represents a culmination of countless hours spent honing
            skills, engaging in creative projects, and collaborating with peers
            and industry professionals.
          </p>

          <p>
            This certificate signifies the successful completion of a rigorous
            program at RIFTI, equipping you for a career in the competitive film
            and television industry. It recognizes your skills and readiness for
            professional opportunities. This credential can open doors to
            internships, job placements, and collaborations, making you a
            competitive candidate in the industry.
          </p>
        </div>

        <div className="right">
          <img src={certificateImg} alt="Certificate" />
        </div>
      </div>
    </section>
  );
};

export default CertificateSection;

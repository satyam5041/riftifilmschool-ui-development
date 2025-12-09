import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";
import logo from "../../../src/images/Rifti-logo.webp";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
       <div className="footer-top">
      <ul>
        <li><Link to="/about">Direction</Link></li>
        <li><Link to="#">Acting</Link></li>
        <li><Link to="#">Script Writing</Link></li>
        <li><Link to="#">Photography</Link></li>
        <li><Link to="#">Cinematography</Link></li>
        <li><Link to="#">Editing</Link></li>
        <li><Link to="#">Colour Grading</Link></li>
        <li><Link to="#">Dubbing</Link></li>
        <li><Link to="#">Sound Engineering</Link></li>
        <li><Link to="#">Tv News Reading And Ar</Link></li>
      </ul>
    </div>
      
      {/* Top Section */}
      <div className="footer-container">

        {/* Left Logo Block */}
        <div className="footer-about">
          <img src={logo} alt="RIFTI Logo" className="footer-logo" />
          <p>Your Gateway to Mastering the Art of Cinema</p>
          <p className="footer-tagline">
            * ROTOMAKER INTERNATIONAL FILM & TELEVISION INSTITUTE *
          </p>
        </div>

        {/* Courses */}
        <div className="footer-col">
          <h4>Courses</h4>
          <ul>
           <li><Link to="/about">Direction</Link></li>
        <li><Link to="#">Acting</Link></li>
        <li><Link to="#">Script Writing</Link></li>
        <li><Link to="#">Photography</Link></li>
        <li><Link to="#">Cinematography</Link></li>
        <li><Link to="#">Editing</Link></li>
        <li><Link to="#">Colour Grading</Link></li>
        <li><Link to="#">Dubbing</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><Link to="#">Help Center</Link></li>
            <li><Link to="#">Resources</Link></li>
            <li><Link to="#">Community</Link></li>
            <li><Link to="#">Careers</Link></li>
            <li><Link to="#">FAQ</Link></li>
            <li><Link to="#">Contact Us</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-col">
          <h4>Customer Service</h4>
          <ul>
            <li><Link to="#">Privacy Policy Terms & Conditions</Link></li>
        
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact</h4>

          <p>
            <a href="mailto:info@riftifilmschool.com">
              info@riftifilmschool.com
            </a>
          </p>

          <p className="phone">
            <a href="tel:+919642292000">+91 96422 92000</a>
          </p>

          {/* Social Icons */}
          <div className="footer-social">
            <a
              href="https://www.facebook.com/RiftiFilmSchool"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://x.com/Riftifilmschool"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter />
            </a>

            <a
              href="https://www.youtube.com/@RiftiFilmSchool"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>

            <a
              href="https://www.instagram.com/riftifilmschool/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://in.pinterest.com/riftifilmschool/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="footer-bottom">
        <div className="bottom-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-conditions">Terms & Conditions</a>
        </div>

        <p>© Copyright 2024, RIFTI</p>
      </div>

      {/* Scroll To Top Button */}
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ▲
      </button>
    </footer>
  );
};

export default Footer;

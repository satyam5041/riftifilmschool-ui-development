import React from "react";
import "./Topbar.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPinterestP } from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="topbar">
       <div className="topbar-left">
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
          href="https://www.instagram.com/riftifilmschool/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.youtube.com/@RiftiFilmSchool"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube />
        </a>

        <a
          href="https://in.pinterest.com/riftifilmschool/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaPinterestP />
        </a>
      </div>

      <div className="topbar-center">
        The Original Hands-on Film, Media, and Performing Arts School
      </div>

      <div className="topbar-right">
        * ROTOMAKER INTERNATIONAL FILM & TELEVISION INSTITUTE *
      </div>
    </div>
  );
};

export default Topbar;
/* import React from "react";
import "./Topbar.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPinterestP } from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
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
          href="https://www.instagram.com/riftifilmschool/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.youtube.com/@RiftiFilmSchool"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube />
        </a>

        <a
          href="https://in.pinterest.com/riftifilmschool/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaPinterestP />
        </a>
      </div>

      <div className="topbar-right">
        <button>REQUEST INFORMATION</button>
        <button>DOWNLOAD BROCHURE</button>
        <button>STUDENT PROJECTS</button>
      </div>
    </div>
  );
};

export default Topbar; */


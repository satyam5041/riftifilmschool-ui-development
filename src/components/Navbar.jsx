import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../src/images/Rifti-logo.webp";

const Navbar = () => {
  const [showCourses, setShowCourses] = useState(false);
  const [activeMenu, setActiveMenu] = useState("HOME");

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);
  };

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <img src={logo} alt="Logo" />
      </div>

      <ul className="nav-menu">

        <li 
          onClick={() => handleMenuClick("HOME")} 
          className={activeMenu === "HOME" ? "active" : ""}
        >
          HOME
        </li>

        <li 
          onClick={() => handleMenuClick("AboutUsPage")} 
          className={activeMenu === "AboutUsPage" ? "active" : ""}
        >
          ABOUT
        </li>

        {/* DROPDOWN */}
        <li 
          className={`dropdown ${activeMenu === "COURSES" ? "active" : ""}`}
          onMouseEnter={() => setShowCourses(true)}
          onMouseLeave={() => setShowCourses(false)}
          onClick={() => handleMenuClick("COURSES")}
        >
          COURSES ▾

          {showCourses && (
            <ul className="dropdown-menu">
              <li>Cinematography</li>
              <li>Photography</li>
              <li>Direction</li>
              <li>Acting</li>
              <li>Script Writing</li>
              <li>Editing</li>
              <li>Dubbing</li>
              <li>Color Grading</li>
              <li>Sound Engineering</li>
            </ul>
          )}
        </li>

        <li 
          onClick={() => handleMenuClick("BROCHURE")}
          className={activeMenu === "BROCHURE" ? "active" : ""}
        >
          BROCHURE
        </li>

        <li 
          onClick={() => handleMenuClick("ALUMNI")}
          className={activeMenu === "ALUMNI" ? "active" : ""}
        >
          ALUMNI
        </li>

        <li 
          onClick={() => handleMenuClick("GALLERY")}
          className={activeMenu === "GALLERY" ? "active" : ""}
        >
          GALLERY
        </li>

        <li 
          onClick={() => handleMenuClick("CONTACT")}
          className={activeMenu === "CONTACT" ? "active" : ""}
        >
          CONTACT
        </li>
      </ul>

      <div className="nav-buttons">
        <button className="call-btn">CALL NOW</button>
        <button className="apply-btn">APPLY NOW</button>
      </div>

    </nav>
  );
};

export default Navbar;

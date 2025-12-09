import React, { useState } from "react";
import "./CareerAccordion.css";
import { FaChevronDown } from "react-icons/fa";

const CareerAccordion = ({ title, data }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion-wrapper">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <h3>{title}</h3>
        <FaChevronDown className={open ? "icon rotate" : "icon"} />
      </div>

      <div className={`accordion-body ${open ? "open" : ""}`}>
        <div className="career-table">
          {data.map((row, index) => (
            <div className="career-row" key={index}>
              <div className="label">{row.label}</div>
              <div className="value">{row.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerAccordion;

import React, { useState } from "react";
import "./FAQ.css";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const faqData = [
  {
    question: "What courses do you offer at Rift Film School?",
    answer: "We offer courses in Filmmaking, Direction, Editing, VFX, Photography, Cinematography, and more.",
  },
  {
    question: "What is the duration of each course?",
    answer: "Each course is available in 3 Months, 6 Months, and 1 Year durations.",
  },
  {
    question: "Is there any hands-on experience during the course?",
    answer: "Yes! We follow 90% practical training, giving students real-time industry projects.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">FAQ</h2>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div key={index} className="faq-item">
            
            {/* Question Row */}
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{index + 1}. {item.question}</span>

              {openIndex === index ? (
                <FaChevronDown className="faq-icon" />
              ) : (
                <FaChevronRight className="faq-icon" />
              )}
            </div>

            {/* Answer */}
            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}

          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;

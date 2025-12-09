import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    persons: '',
    date: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking Submitted:', formData);
  };

  return (
    <div className="book-section">
      <h2 className="title">Book A Table</h2>
      <div className="book-container">
        <form className="book-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your Email" onChange={handleChange} required />
          <select name="persons" onChange={handleChange} required>
            <option value="">How many persons?</option>
            {[1, 2, 3, 4, 5, 6].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <input type="date" name="date" onChange={handleChange} required />
          <button type="submit" className="book-btn">BOOK NOW</button>
        </form>
        <div className="map-box">
          <iframe
            title="location"
            src="https://maps.google.com/maps?q=New York City Hall&t=&z=13&ie=UTF8&iwloc=&output=embed"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

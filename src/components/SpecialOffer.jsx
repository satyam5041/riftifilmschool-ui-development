import React from 'react';
import './SpecialOffer.css';
import { FaShoppingCart } from 'react-icons/fa';

const SpecialOffer = ({ image, title, discount }) => {
  return (
    <div className="offer-card">
      <div className="offer-img-wrapper">
        <img src={image} alt={title} className="offer-img" />
      </div>
      <div className="offer-details">
        <h3>{title}</h3>
        <h2>{discount} <span>Off</span></h2>
        <button className="offer-btn">
          Order Now <FaShoppingCart className="cart-icon" />
        </button>
      </div>
    </div>
  );
};

export default SpecialOffer;

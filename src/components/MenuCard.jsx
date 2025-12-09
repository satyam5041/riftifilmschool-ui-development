import React from 'react';
import './MenuCard.css';
import cartIcon from '../images/image3.jpg'; // use any cart icon

const MenuCard = ({ item }) => (
  <div className="menu-card">
    <img src={require(`../images/${item.img}`)} alt={item.title} className="menu-img" />
    <div className="menu-details">
      <h4>{item.title}</h4>
      <p>
        Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem
        repellendus sed eaque
      </p>
      <div className="menu-bottom">
        <span>${item.price}</span>
        <img src={cartIcon} alt="Add to cart" className="cart-icon" />
      </div>
    </div>
  </div>
);

export default MenuCard;

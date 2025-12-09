import React from 'react';
import './MenuFilter.css';

const MenuFilter = ({ categories, selected, onSelect }) => (
  <div className="menu-filter">
    {categories.map(cat => (
      <button
        key={cat}
        className={`filter-btn ${selected === cat ? 'active' : ''}`}
        onClick={() => onSelect(cat)}
      >
        {cat}
      </button>
    ))}
  </div>
);

export default MenuFilter;

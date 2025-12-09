import React, { useState } from 'react';
import './MenuPage.css';
import MenuFilter from '../components/MenuFilter';
import MenuCard from '../components/MenuCard';

const menuItems = [
  { id: 1, category: 'Pizza', title: 'Delicious Pizza', price: 20, img: 'f1.png' },
  { id: 2, category: 'Burger', title: 'Delicious Burger', price: 15, img: 'f2.png' },
  { id: 3, category: 'Pizza', title: 'Delicious Pizza', price: 17, img: 'f3.png' },
  { id: 4, category: 'Fries', title: 'Crispy Fries', price: 10, img: 'f4.png' },
  { id: 5, category: 'Pasta', title: 'Creamy Pasta', price: 18, img: 'f5.png' },
];

const allCategories = ['All', ...new Set(menuItems.map(item => item.category))];

const MenuPage = () => {
  const [selected, setSelected] = useState('All');

  const filteredItems =
    selected === 'All' ? menuItems : menuItems.filter(item => item.category === selected);

  return (
    <section className="menu-section">
      <h2 className="menu-title">Our Menu</h2>
      <MenuFilter categories={allCategories} selected={selected} onSelect={setSelected} />
      <div className="menu-grid">
        {filteredItems.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MenuPage;

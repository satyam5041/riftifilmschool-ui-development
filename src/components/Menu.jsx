const items = [
  { category: "Pizza", title: "Delicious Pizza", image: "/images/burger-fries" },
  { category: "Burger", title: "Delicious Burger", image: "/images/about-burger" },
  { category: "Pizza", title: "Delicious Pizza", image: "/images/image3" },
];

const Menu = () => (
  <section className="menu">
    <h2>Our Menu</h2>
    <div className="menu-filters">
      <button>All</button>
      <button>Burger</button>
      <button>Pizza</button>
      <button>Pasta</button>
      <button>Fries</button>
    </div>
    <div className="menu-items">
      {items.map((item, i) => (
        <div key={i} className="menu-card">
          <img src={item.image} alt={item.title} />
          <h4>{item.title}</h4>
          <p>Some description for {item.title}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Menu;

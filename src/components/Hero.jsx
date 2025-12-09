import './Hero.css';
import burgerImg from '../images/hero-bg.jpg'; // make sure you have an image file here

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Fast Food Restaurant</h1>
        <p>
          Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia
          laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat
          dolore, iste magni quos nihil ducimus libero ipsam.
        </p>
        <button className="order-now-btn">Order Now</button>
        <div className="dots">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </div>
      <div className="hero-img">
        <img src={burgerImg} alt="Burger and Fries" />
      </div>
    </section>
  );
};

export default Hero;

const BookTable = () => (
  <section className="book-table">
    <form>
      <input type="text" placeholder="Your Name" required />
      <input type="tel" placeholder="Phone Number" required />
      <input type="email" placeholder="Your Email" required />
      <input type="number" placeholder="How many persons?" />
      <input type="date" />
      <button type="submit" className="order-btn">Book Now</button>
    </form>
    <div className="map">
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?..."
        style={{ width: "100%", height: "300px", border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  </section>
);

export default BookTable;

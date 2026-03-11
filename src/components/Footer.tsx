import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>Oviedo Salon</h2>
            <p>Premium hair care and styling services tailored to your unique beauty.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h3>Quick Links</h3>
              <a href="#services">Services</a>
              <a href="#location">Location</a>
              <a href="#booking">Book Now</a>
            </div>
            <div className="link-group">
              <h3>Follow Us</h3>
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">TikTok</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Oviedo Hair Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

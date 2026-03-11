import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Oviedo Salon</h1>
        </div>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-cta">
          <a href="#booking" className="btn-primary">Book Now</a>
        </div>
      </div>
    </header>
  );
};

export default Header;

import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Elevate Your Style.</h2>
        <p>Premium hair care and styling in the heart of Oviedo.</p>
        <div className="hero-actions">
          <a href="#booking" className="btn-primary">Book an Appointment</a>
          <a href="#services" className="btn-secondary">Explore Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

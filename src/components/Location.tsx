import './Location.css';

const Location = () => {
  return (
    <section id="location" className="location">
      <div className="section-container">
        <div className="location-content">
          <div className="location-info">
            <h2>Visit Our Salon</h2>
            <p className="subtitle">Conveniently located in the heart of Oviedo, Asturias.</p>
            
            <div className="info-block">
              <h3>Address</h3>
              <p>Calle de Uría, 15<br/>33003 Oviedo, Asturias, Spain</p>
            </div>
            
            <div className="info-block">
              <h3>Hours</h3>
              <p>Monday - Friday: 9:00 AM - 8:00 PM<br/>Saturday: 10:00 AM - 4:00 PM<br/>Sunday: Closed</p>
            </div>
            
            <div className="info-block">
              <h3>Contact</h3>
              <p>+34 985 12 34 56<br/>hello@oviedosalon.com</p>
            </div>
          </div>
          
          <div className="location-map">
            <iframe 
              src="https://maps.google.com/maps?q=Oviedo,%20Spain&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Oviedo"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;

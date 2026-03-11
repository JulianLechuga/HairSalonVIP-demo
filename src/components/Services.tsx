import './Services.css';

const services = [
  {
    title: 'Precision Haircuts',
    description: 'Tailored to your features, lifestyle, and hair texture.',
    price: 'From €35',
    delay: '0.1s'
  },
  {
    title: 'Expert Coloring',
    description: 'Balayage, highlights, or a complete color transformation.',
    price: 'From €70',
    delay: '0.2s'
  },
  {
    title: 'Signature Styling',
    description: 'Blowouts, updos, and styling for any special occasion.',
    price: 'From €45',
    delay: '0.3s'
  },
  {
    title: 'Keratin Treatment',
    description: 'Smooth, frizz-free hair that lasts for months.',
    price: 'From €150',
    delay: '0.4s'
  }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="section-container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Elevating your beauty with passion and precision.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ animationDelay: service.delay }}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

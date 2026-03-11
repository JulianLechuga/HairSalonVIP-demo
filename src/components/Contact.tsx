import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="section-header">
          <h2>Ready to transform your look?</h2>
          <p>Book your appointment today and let our experts take care of you.</p>
        </div>
        
        <div className="contact-form-container" id="booking">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="Jane Doe" required />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="jane@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="+34 600 000 000" />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="service">Desired Service</label>
              <select id="service" required defaultValue="">
                <option value="" disabled>Select a service...</option>
                <option value="haircut">Precision Haircut</option>
                <option value="color">Expert Coloring</option>
                <option value="styling">Signature Styling</option>
                <option value="keratin">Keratin Treatment</option>
                <option value="consultation">Free Consultation</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Additional Notes</label>
              <textarea id="message" rows={4} placeholder="Tell us more about what you're looking for..."></textarea>
            </div>
            
            <button type="submit" className="btn-submit">Request Appointment</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

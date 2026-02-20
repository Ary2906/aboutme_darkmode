import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="section contact-me" data-section="section4">
      <div className="container">
        <div className="section-heading">
          <h2>Contact Me</h2>
          <div className="line-dec"></div>
          <span>Feel free to reach out to me for any inquiries.</span>
        </div>
        <div className="row">
          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-control"
                ></textarea>
              </div>
              <button type="submit" className="white-button">Send Message</button>
            </form>
          </div>
          <div className="col-md-6">
            <div className="contact-info">
              <h4>Contact Information</h4>
              <ul>
                <li>
                  <i className="fa fa-map-marker"></i>
                  <span>Your Location</span>
                </li>
                <li>
                  <i className="fa fa-phone"></i>
                  <span>+1 234 567 8900</span>
                </li>
                <li>
                  <i className="fa fa-envelope"></i>
                  <span>your.email@example.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

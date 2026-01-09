import '../css/contact.css';
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import contactImage from '../image/image.png';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_ch3jpx6',     // ✅ your actual Service ID
      'template_5ivrrz9',    // ✅ your actual Template ID
      form.current,
      'n3hrgp4-k0KNVTpKr'    // ✅ your Public Key
    ).then(
      () => {
        alert('Message sent successfully!');
      },
      () => {
        alert('Failed to send message. Please try again.');
      }
    );
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">📞 Get In Touch</h2>
      <div className="contact-container">
        
        {/* Left side: Image */}
        <div className="contact-left">
          <img src={contactImage} alt="Contact Illustration" className="contact-img" />
        </div>

        {/* Right side: Form */}
        <div className="contact-right">
          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <input type="text" name="name" placeholder="Name" required />
            <input type="email" name="email" placeholder="Email" required />
            <input type="tel" name="phone" placeholder="Phone" />
            <textarea name="message" placeholder="Message" rows="5" required></textarea>
            <button type="submit">Submit 🛫</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

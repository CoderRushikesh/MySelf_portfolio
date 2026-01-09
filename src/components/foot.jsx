import React from 'react';
import '../css/footer.css'
import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram, FaTelegram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-left">
          <h3>Rushikesh's Portfolio</h3>
          <p>Thank you for visiting my personal portfolio website.</p>
          <p>Connect with me over socials.</p>
        </div>

        <div className="footer-center">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
        
            <li><a href="#skillsTools">Skills</a></li>
            
            <li><a href="#projects">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
          </ul>
        </div>

        <div className="footer-right">
          <h4>Contact Info</h4>
          <p>📞 +91 9876543210</p>
          <p>📧 rushikesh@example.com</p>
          <p>📍 Pune, India - 411038</p>
          <div className="social-icons">
            <a href="https://linkedin.com/in/rushikeshkamble" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/rushikeshkamble" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="mailto:rushikesh@example.com"><FaEnvelope /></a>
            <a href="https://instagram.com/rushikeshkamble" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://t.me/rushikeshkamble" target="_blank" rel="noopener noreferrer"><FaTelegram /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Designed With ❤️ By Rushikesh Kamble</p>
      </div>
    </footer>
  );
};

export default Footer;

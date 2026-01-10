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
          <p>📞 +91 7709200299</p>
          <p>📧 rushikamble462@example.com</p>
          <p>📍 Pune, India - 41002</p>
          <div className="social-icons">
            <a href="https://www.linkedin.com/in/rushikesh-kamble-605a38293" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/CoderRushikesh" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="mailto:rushikesh@example.com"><FaEnvelope /></a>
            <a href="https://www.instagram.com/ii_rishi_ll/?next=%2F" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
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

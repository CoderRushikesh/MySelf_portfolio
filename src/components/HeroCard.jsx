import React from 'react';
import '../css/HeroCard.css';
import myImage from '../image/my.png';

const HeroCard = () => {

const scrollToContact = () => { const contactSection = document.getElementById('contact');
   if (contactSection) { contactSection.scrollIntoView({ behavior: 'smooth' }); } };


  return (
    <section className="hero-wrapper">
      <div className="hero-card">
        <div className="hero-left">
          <img src={myImage} alt="Instructor" className="hero-img" />
        </div>
        <div className="hero-right">
          <h1 className="hero-title">Software Developer</h1>
          <p className="hero-subtitle">
            Rushikesh kamble
          </p>
          <button className="hero-cta" onClick={scrollToContact}>Email Me</button>
        </div>
      </div>
    </section>
  );
};

export default HeroCard;

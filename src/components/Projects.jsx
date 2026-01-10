import React from 'react';
import '../css/projects.css';
import foodImg from '../image/food.png';
import paypal from '../image/paypal.jpg';
import myself from '../image/myself.png';
import makeup from '../image/makeup.png';
import photography from '../image/photography.png'
const projects = [

  {
    title: 'Food delivery',
    category: 'Frontend Design',
    description:
      '🍔 Food Delivery Website A responsive **Food Delivery Website** built using modern web technologies. This project showcases an online food ordering platform with a clean UI, smooth navigation, and essential features for browsing menus, adding items to cart, and placing orders..',
    link: 'https://github.com/CoderRushikesh/Food-Delivery-Website',
    image: foodImg
  },
  {
    title: 'Paypal Provider api',
    category: 'Backend Rest api (microservice)',
    description: ' 💳 PayPal Provider API This project implements **PayPal payment integration** for a Food Delivery Website. It provides a secure backend service to handle online transactions, ensuring safe and reliable checkout experiences for customers.',
    link: 'https://github.com/CoderRushikesh/paypal_provider_api',
    image: paypal
  },
  
  {
    title: 'Myself portfolio',
    category: 'Web page',
    description:
      'A modern, responsive **personal portfolio website** built with React.js. This project showcases  skills projects and professional journey with a clean UI and smooth navigation',  
         
    link: 'https://github.com/rushikeshkamble/git-visualizer',
    image: myself
  },
   {
    title: 'Free lancing work ( make artist webapp  , tejas photography )',
    category: 'Web page',
    description:
      '  free-lacing work , hinding details .... because of client pravicy  ',  
         
    image: makeup,
    image2 : photography
  },
  
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">📁 Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-left">
              <h3>{project.title}</h3>
              <p className="category">{project.category}</p>
              <p className="description">{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                {project.link}
              </a>
            </div>
            <div className="project-right">
              <img src={project.image} alt={project.title} className="project-img" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

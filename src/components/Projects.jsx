import React from 'react';
import '../css/projects.css';

const projects = [
  {
    title: 'Dexter',
    category: 'Full Stack Web App',
    description:
      'Dexter is a full-stack application for managing student records and performance. Built with React, Spring Boot, and MySQL.',
    link: 'https://github.com/rushikeshkamble/dexter',
    image: 'https://source.unsplash.com/featured/?code'
  },
  {
    title: 'Portfolio Website',
    category: 'Frontend Design',
    description:
      'A pixel-perfect personal portfolio built in React.js with exact color matching and responsive layout.',
    link: 'https://rushikeshkamble.netlify.app',
    image: 'https://source.unsplash.com/featured/?portfolio'
  },
  {
    title: 'Git Workflow Visualizer',
    category: 'DevOps Tool',
    description:
      'A tool to visualize Git branching and merging strategies. Integrated with SourceTree and GitBucket.',
    link: 'https://github.com/rushikeshkamble/git-visualizer',
    image: 'https://source.unsplash.com/featured/?git'
  }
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

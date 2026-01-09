import React from 'react';
import '../css/experience.css';





const experiences = [
  {
    company: 'Self Employed',
    role: 'Full Stack Developer',
    duration: 'June 2021 - Present',
    description: [
      'Self-Employed Full Stack Developer specializing in creating responsive, user-friendly web applications.',
      'Experienced in designing and building both front-end and back-end solutions.',
      'Managing projects independently from concept to deployment.'
    ]
  },
  {
    company: 'Robowaves',
    role: 'Java FullStack Developer | Internship',
    duration: 'Feb 2025 - July 2025',
    description: [
      'Working on Java-based real-time application development with hands-on experience.',
      'Designed and integrated backend and frontend components to create scalable, user-friendly systems.',
      'Ensured coding best practices, clean architecture, and deployment on AWS.',
      'Collaborated with the team throughout the full software development lifecycle (SDLC) using Agile Scrum practices.',
      'Collaborated with peers to troubleshoot, test, and enhance key features.'
    ]
  },
  {
    company: 'Robowaves',
    role: 'Java FullStack Developer | Internship',
    duration: 'Feb 2025 - July 2025',
    description: [
      'Working on Java-based real-time application development with hands-on experience.',
      'Designed and integrated backend and frontend components to create scalable, user-friendly systems.',
      'Ensured coding best practices, clean architecture, and deployment on AWS.',
      'Collaborated with the team throughout the full software development lifecycle (SDLC) using Agile Scrum practices.',
      'Collaborated with peers to troubleshoot, test, and enhance key features.'
    ]
  }
];

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <h2 className="experience-title">🧰 Experience</h2>
      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div className="timeline-item" key={index}>
            <div className="experience-card">
              <h3>{exp.company}</h3>
              <h4>{exp.role}</h4>
              <p className="duration">{exp.duration}</p>
              <ul>
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

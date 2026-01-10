import React from 'react';
import '../css/experience.css';





const experiences = [
  {
    company: 'Self Employed',
    role: 'Full Stack Developer',
    duration: 'June 2023 - Present',
    description: [
      'Self-Employed Full Stack Developer specializing in creating responsive, user-friendly web applications.',
      'had a freelacning experience developed and deploy sites - 1 Tejas photograpy , 2 Tejswinig Bridal Makeup ',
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
    company: 'HH Tech',
    role: 'Java developer',
    duration: 'sep 2025 - dec 2025',
    description: [
     'Performed in-depth technical analysis of PayPal Standard Checkout Order API and collaboratively finalized the integration approach with the team.',
'Developed paypal-provider-service integrating with PayPal REST APIs: Create Order & Capture Order.',
'Designed and implemented payment status tracking with 100% accuracy in lifecycle transitions.',
'Secured API communication using OAuth 2.0 (Client Credentials grant). Basic Auth & Access Token.',
'Built a robust error handling system with custom error codes and centralized exception handling in Spring Boot.',
'Implemented microservices with circuit breaker for fault tolerance and integrated distributed logging using Micrometer.', 
'Used Spring JDBC with MySQL for efficient data access and transaction persistence.',
'Implemented Redis cache to optimize access token management for outbound API calls.',
'Applied design patterns like Factory and Builder to ensure modular and scalable system architecture.',
'Deployed services using AWS EC2, managed database with RDS, and secrets with AWS Secrets Manager.',
'Wrote unit tests with JUnit & Mockito, maintaining high code coverage and reliability.',
'Followed Agile Scrum; awarded STAR Performer for timely delivery and supporting sprint goals.'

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

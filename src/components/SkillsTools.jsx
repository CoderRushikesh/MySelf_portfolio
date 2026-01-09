import React from 'react';
import '../css/SkillsTools.css';

// const skills = [
//   { name: 'Java', icon: require() },
//   { name: 'Spring Boot', icon: require() },
//   { name: 'Kafka', icon: require() },
//   { name: 'Jenkins', icon: require() },
//   // Add more...
// ];

const skills = [ 'Java', 'Spring Boot', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'MySQL', 'PostgreSQL', 'Git', 'GitHub', 'Postman', 'Eclipse-IDE', 'VS Code', 'Bootstrap', 'ReactJS', 'AWS', 'ActiveMQ', 'ELK', 'Kafka', 'Kubernetes', 'Jenkins' ];

const SkillsTools = () => {
  return (
    <div>
<h2 className='SKILL'>Skills & Tools</h2>
    <section className="skills-section">
      {/* <h2>Skills & Tools</h2>
      <div className="skills-grid"> 
      {skills.map((skill) => ( <div className="skill-card" key={skill.name}> 
      <img src={skill.icon} alt={skill.name} className="skill-icon" />
      <span>{skill.name}</span>
      </div>
      ))}
      </div> */}


      <div className="skills-grid">
        {skills.map((skill) => (
            <div className="skill-card" key={skill}>
            <span>{skill}</span>
          </div>
        ))}
      </div>


    </section>
        </div>
  );
};

export default SkillsTools;

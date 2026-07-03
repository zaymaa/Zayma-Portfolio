import React from 'react';
import './clients.css';
import webSettings from '../../assets/web-settings.gif';
import webDeveloper from '../../assets/web-developer.gif';
import activityFeed from '../../assets/activity-feed.gif';
import database from '../../assets/database.gif';
import responsive from '../../assets/responsive.gif';

const Clients = () => {
  const skills = [
    {
      icon: responsive,
      title: 'Programming Languages',
      details: [
        'Python',
        'Java',
        'JavaScript',
        'C#',
        'C/C++',
      ],
    },
    {
      icon: webDeveloper,
      title: 'Software Development',
      details: [
        'React',
        'Node.js',
        'Express.js',
        'HTML5',
        'CSS3',
        'REST APIs',
      ],
    },
    {
      icon: webSettings,
      title: 'Computer Vision & AI',
      details: [
        'OpenCV',
        'Image Processing',
        'OCR',
        'OMR',
        'AI Integration',
        'AI-Powered Applications',
      ],
    },
    {
      icon: database,
      title: 'Databases & Tools',
      details: [
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Git & GitHub',
        'Docker',
        'Postman',
      ],
    },
    {
      icon: activityFeed,
      title: 'Computer Science Fundamentals',
      details: [
        'Object-Oriented Programming',
        'Data Structures',
        'Algorithms',
        'Problem Solving',
        'Software Design',
      ],
    },
  ]; 

return (
  <section id="clients">
    <h2 className="clients-title"><span className="highlight">Technical</span> Skills</h2>

    {/* Profesyonel açıklama */}
    <p className="clients-intro">
      As a computer engineering student, I have foundational knowledge in algorithms, data structures, and software design principles. Below are the areas and technologies where I excel.
    </p>

    <div className="clients-grid">
      {skills.map((skill, index) => (
        <div key={index} className="skill-card">
          <div className="icon">
            <img src={skill.icon} alt={skill.title} />
          </div>
          <h3>{skill.title}</h3>
          <ul>
            {skill.details.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);
};

export default Clients;

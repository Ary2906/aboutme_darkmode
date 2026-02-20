import React from 'react';

export default function Skills() {
  const skills = [
    { name: 'HTML5', percentage: 90 },
    { name: 'CSS3', percentage: 85 },
    { name: 'JavaScript', percentage: 80 },
    { name: 'React', percentage: 85 },
  ];

  return (
    <section className="section what-i-do" data-section="section2">
      <div className="container">
        <div className="section-heading">
          <h2>What I'm Good At</h2>
          <div className="line-dec"></div>
          <span>These are the skills and technologies I specialize in.</span>
        </div>
        <div className="row">
          {skills.map((skill) => (
            <div className="col-md-6" key={skill.name}>
              <div className="service-item">
                <div className="first-service-icon service-icon">
                  <i className="fa fa-code"></i>
                </div>
                <h4>{skill.name}</h4>
                <p>Proficiency: {skill.percentage}%</p>
                <div className="progress-bar">
                  <div className="progress" style={{width: `${skill.percentage}%`}}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

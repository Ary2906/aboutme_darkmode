import React from 'react';

export default function Portfolio() {
  const projects = [
    { id: 1, title: 'Project One', category: 'web-design', image: '/assets/images/left-image.jpg' },
    { id: 2, title: 'Project Two', category: 'web-design', image: '/assets/images/right-image.jpg' },
    { id: 3, title: 'Project Three', category: 'graphic-design', image: '/assets/images/left-image.jpg' },
    { id: 4, title: 'Project Four', category: 'graphic-design', image: '/assets/images/right-image.jpg' },
  ];

  return (
    <section className="section my-work" data-section="section3">
      <div className="container">
        <div className="section-heading">
          <h2>My Work</h2>
          <div className="line-dec"></div>
          <span>Here are some of my recent projects and works.</span>
        </div>
        <div className="row">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <div className="portfolio-item">
                <div className="portfolio-img">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="portfolio-caption">
                  <h4>{project.title}</h4>
                  <span className="portfolio-category">{project.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

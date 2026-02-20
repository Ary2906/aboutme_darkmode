import React, { useState } from 'react';
import './Sidebar.css';

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('section1');

  const handleMenuClick = (sectionId, e) => {
    e.preventDefault();
    setActiveSection(sectionId);
    
    // Smooth scroll to section
    const section = document.querySelector(`[data-section="${sectionId}"]`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="menu" className="menu">
      <div className="container">
        <div className="image">
          <a href="#"><img src="/assets/images/author-image.jpg" alt="Author" /></a>
        </div>
        <div className="author-content">
          <h4>Reflux Me</h4>
          <span>Web Designer</span>
        </div>
        <nav className="main-nav" role="navigation">
          <ul className="main-menu">
            <li className={activeSection === 'section1' ? 'active' : ''}>
              <a href="#section1" onClick={(e) => handleMenuClick('section1', e)}>About Me</a>
            </li>
            <li className={activeSection === 'section2' ? 'active' : ''}>
              <a href="#section2" onClick={(e) => handleMenuClick('section2', e)}>What I'm good at</a>
            </li>
            <li className={activeSection === 'section3' ? 'active' : ''}>
              <a href="#section3" onClick={(e) => handleMenuClick('section3', e)}>My Work</a>
            </li>
            <li className={activeSection === 'section4' ? 'active' : ''}>
              <a href="#section4" onClick={(e) => handleMenuClick('section4', e)}>Contact Me</a>
            </li>
          </ul>
        </nav>
        <div className="social-network">
          <ul className="soial-icons">
            <li>
              <a href="https://fb.com/templatemo" target="_blank" rel="noopener noreferrer">
                <i className="fa fa-facebook"></i>
              </a>
            </li>
            <li>
              <a href="#"><i className="fa fa-twitter"></i></a>
            </li>
            <li>
              <a href="#"><i className="fa fa-linkedin"></i></a>
            </li>
            <li>
              <a href="#"><i className="fa fa-dribbble"></i></a>
            </li>
            <li>
              <a href="#"><i className="fa fa-rss"></i></a>
            </li>
          </ul>
        </div>
        <div className="copyright-text">
          <p>Copyright 2024 Reflux Design</p>
        </div>
      </div>
    </div>
  );
}

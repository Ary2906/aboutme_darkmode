import React from 'react';
import Sidebar from './components/Sidebar';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import ThemeSwitcher from './components/ThemeSwitcher';
import './App.css';
import '../src/themes.css';


export default function App() {
  return (
    <div id="page-wraper">
      <Sidebar />
      <div className="main-content">
        <AboutMe />
        <Skills />
        <Portfolio />
      <ThemeSwitcher />
        <Contact />
      </div>
    </div>
  );
}

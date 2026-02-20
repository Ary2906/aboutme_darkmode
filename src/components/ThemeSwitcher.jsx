import React, { useState, useEffect } from 'react';
import './ThemeSwitcher.css';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState('default');

  useEffect(() => {
    // Get saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'default';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const themes = [
    { id: 'default', icon: '🔴', label: 'Default Red' },
    { id: 'light', icon: '☀️', label: 'Light' },
    { id: 'dark', icon: '🌙', label: 'Dark' },
    { id: 'invert', icon: '💜', label: 'Invert' },
    { id: 'multicolor', icon: '🌈', label: 'Multicolor' },
  ];

  return (
    <div className="theme-switcher">
      <div className="theme-switcher-label">Themes:</div>
      {themes.map((t) => (
        <button
          key={t.id}
          className={`theme-btn ${theme === t.id ? 'active' : ''}`}
          onClick={() => handleThemeChange(t.id)}
          title={t.label}
        >
          <span className="theme-icon">{t.icon}</span>
        </button>
      ))}
    </div>
  );
}

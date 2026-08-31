import React from 'react';

const Sidebar = ({ activeSection, isMobileNavOpen, toggleMobileNav, navigateTo }) => {
  const navItems = [
    { id: 'home',      label: 'Home',      icon: 'fa fa-home' },
    { id: 'about',     label: 'About',     icon: 'fa fa-user' },
    { id: 'services',  label: 'Services',  icon: 'fa fa-list' },
    { id: 'portfolio', label: 'Portfolio', icon: 'fa fa-briefcase' },
    { id: 'contact',   label: 'Contact',   icon: 'fa fa-comments' },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    navigateTo(id);
  };

  return (
    <div className={`aside ${isMobileNavOpen ? 'open' : ''}`}>
      <a
        href="#"
        className="logo"
        onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
      >
        <span className="logo-mark">J</span>
        <span className="logo-text">
          Jacob
          <span className="logo-sub">Full-Stack Developer</span>
        </span>
      </a>

      <div
        className={`nav-toggler ${isMobileNavOpen ? 'open' : ''}`}
        onClick={toggleMobileNav}
        aria-label="Toggle navigation"
      >
        <span></span>
      </div>

      <span className="nav-label">Menu</span>
      <ul className="nav">
        {navItems.map(({ id, label, icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={(e) => handleClick(e, id)}
            >
              <i className={icon}></i>
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="aside-footer">
        <span className="status-pill">
          <span className="status-dot"></span>
          Available for work
        </span>
        <a
          href="https://github.com/Jacobkitams?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="aside-social"
          aria-label="GitHub profile"
        >
          <i className="fab fa-github"></i>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;

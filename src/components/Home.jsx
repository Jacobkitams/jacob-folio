import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import Section from './Section';

const Home = ({ activeSection, prevSection, navigateTo }) => {
  const typingRef = useRef(null);
  const typedRef  = useRef(null);

  useEffect(() => {
    typedRef.current = new Typed(typingRef.current, {
      strings: ['Software Developer', 'IT Support Specialist', 'Systems Analyst', 'Web Developer'],
      typeSpeed: 90,
      backSpeed: 45,
      backDelay: 1600,
      loop: true,
    });
    return () => typedRef.current.destroy();
  }, []);

  return (
    <Section id="home" className="home" activeSection={activeSection} prevSection={prevSection}>
      <div className="container">
        <div className="home-grid">
          <div className="home-info">
            <span className="home-badge">
              <span className="home-badge-dot"></span>
              Available for new projects
            </span>

            <h1 className="home-title">
              <span className="home-title-greet">Hi, I&apos;m</span>
              <span className="home-title-name">Jacob Kitambala</span>
            </h1>

            <h2 className="home-profession">
              <span className="home-profession-prefix">I work as a</span>
              <span className="typing" ref={typingRef}></span>
            </h2>

            <p className="home-lead">
              Results-driven technology professional building secure, scalable web
              applications with PHP, Laravel, JavaScript, MySQL and modern REST APIs —
              turning real-world problems into clean, dependable digital solutions.
            </p>

            <div className="home-actions">
              <a href="/cv/Jacob Kitambala CV.pdf" className="btn" download>
                <i className="fa fa-download"></i> Download CV
              </a>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigateTo && navigateTo('contact')}
              >
                <i className="fa fa-paper-plane"></i> Get in touch
              </button>
            </div>

            <div className="home-stats">
              <div className="home-stat">
                <span className="home-stat-num">3<span>+</span></span>
                <span className="home-stat-label">Years experience</span>
              </div>
              <div className="home-stat">
                <span className="home-stat-num">10<span>+</span></span>
                <span className="home-stat-label">Projects delivered</span>
              </div>
              <div className="home-stat">
                <span className="home-stat-num">12<span>+</span></span>
                <span className="home-stat-label">Technologies</span>
              </div>
            </div>

            <div className="home-socials">
              <a href="https://github.com/Jacobkitams?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:jacobkitams200@gmail.com" aria-label="Email">
                <i className="fa fa-envelope"></i>
              </a>
              <a href="tel:+256775267911" aria-label="Phone">
                <i className="fa fa-phone"></i>
              </a>
            </div>
          </div>

          <div className="home-visual">
            <div className="home-visual-glow"></div>
            <div className="home-visual-frame">
              <img src="/images/image.png" alt="Jacob Kitambala" />
            </div>
            <span className="home-visual-badge home-visual-badge-1">
              <i className="fa fa-code"></i> Full-Stack
            </span>
            <span className="home-visual-badge home-visual-badge-2">
              <i className="fa fa-headset"></i> IT Support
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Home;

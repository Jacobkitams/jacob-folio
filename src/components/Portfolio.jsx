import React, { useState } from 'react';
import Section from './Section';

const projects = [
  { src: '/images/portfolio/Sc1.png',   title: 'SoilSense',                tag: 'AI · Agriculture' },
  { src: '/images/portfolio/Sc8.png',   title: 'NeuralBrain AI',           tag: 'AI · Health' },
  { src: '/images/portfolio/Sc2.png',   title: 'NG Translation',           tag: 'Web Platform' },
  { src: '/images/portfolio/Sc6.jpeg',  title: 'Maman African Restaurant', tag: 'E-commerce' },
  { src: '/images/portfolio/Sc02.png',  title: 'IUEA Today Dashboard',     tag: 'Admin Panel' },
  { src: '/images/portfolio/Sc3.png',   title: 'IUEA Community Portal',    tag: 'Web Platform' },
  { src: '/images/portfolio/Sc7.jpeg',  title: 'IUEA Document Management', tag: 'System' },
  { src: '/images/portfolio/Sc4.png',   title: 'IUEA Student Portal',      tag: 'Auth · Portal' },
];

const Portfolio = ({ activeSection, prevSection }) => {
  const [lightbox, setLightbox] = useState({ open: false, src: '', title: '' });

  const openLightbox  = (src, title) => setLightbox({ open: true, src, title });
  const closeLightbox = () => setLightbox({ open: false, src: '', title: '' });

  return (
    <>
      <Section id="portfolio" className="portfolio" activeSection={activeSection} prevSection={prevSection}>
        <div className="container">
          <div className="row">
            <div className="section-title padd-15">
              <h2>Portfolio</h2>
            </div>
          </div>
          <div className="row">
            <div className="portfolio-heading padd-15">
              <h2>My Major Projects :</h2>
            </div>
          </div>
          <div className="row">
            {projects.map(({ src, title, tag }) => (
              <div className="portfolio-item padd-15 animate-card" key={title}>
                <div
                  className="portfolio-item-inner shadow-dark"
                  onClick={() => openLightbox(src, title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openLightbox(src, title)}
                  aria-label={`Open ${title}`}
                >
                  <div className="portfolio-img">
                    <img src={src} alt={title} loading="lazy" />
                    <div className="portfolio-hover-overlay">
                      <i className="fa fa-search-plus portfolio-zoom-icon"></i>
                      <p className="portfolio-hover-title">{title}</p>
                    </div>
                  </div>
                  <div className="portfolio-item-meta">
                    <span className="portfolio-item-title">{title}</span>
                    {tag && <span className="portfolio-item-tag">{tag}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Lightbox */}
      {lightbox.open && (
        <div
          className="lightbox open"
          id="portfolio-lightbox"
          onClick={(e) => e.target === e.currentTarget && closeLightbox()}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div className="lightbox-content">
            <span className="lightbox-close" onClick={closeLightbox} role="button" aria-label="Close">&times;</span>
            <h3 className="lightbox-title">{lightbox.title}</h3>
            <img src={lightbox.src} alt={lightbox.title} className="lightbox-img" />
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;

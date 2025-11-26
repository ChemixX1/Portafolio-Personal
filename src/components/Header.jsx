import React, { useState, useEffect } from 'react';
import './Header.css';

// IMPORTA LOGOS ASÍ EN PRODUCCIÓN (recomendado):
// import logoIcon from './logopersonal1.png';
// import logoName from './logopersonal2.png';

// Forma poligonal compartida
const CLIP_PATH_SHAPE =
  'polygon(0 0, 100% 0, 100% 80%, 68% 80%, 64% 100%, 36% 100%, 32% 80%, 0 80%)';

// Reusable nav link
const NavLink = ({ href, children }) => (
  <li>
    <a href={href} className="nav-link">
      {children}
      <span className="link-underline"></span>
    </a>
  </li>
);

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      {/* CAPA GLOW DETRÁS */}
      <div
        className={`header-glow ${isScrolled ? 'glow-scrolled' : ''}`}
        style={{
          WebkitClipPath: CLIP_PATH_SHAPE,
          clipPath: CLIP_PATH_SHAPE,
        }}
      ></div>

      {/* CAPA PRINCIPAL NEGRA */}
      <header
        className={`header-main ${isScrolled ? 'main-scrolled' : ''}`}
        style={{
          WebkitClipPath: CLIP_PATH_SHAPE,
          clipPath: CLIP_PATH_SHAPE,
        }}
      >
        {/* Logos centrados */}
        <div className="brand-overlay" aria-hidden="false">
          {/* Si usas import: 
              <img src={logoIcon} alt="Logo personal" className="logo-icon" />
              <img src={logoName} alt="Nombre y frase" className="logo-name" /> 
          */}

          {/* TEMP: rutas directas */}
          <img
            src="/src/logopersonal1.png"
            alt="Logo personal"
            className="logo-icon"
          />
          <img
            src="/src/logopersonal2.png"
            alt="Nombre y frase"
            className="logo-name"
          />
        </div>

        {/* Nav interno */}
        <nav className="navbar-container">
          {/* left */}
          <ul className="nav-list left-nav">
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#about">About</NavLink>
          </ul>

          {/* right */}
          <ul className="nav-list right-nav">
            <NavLink href="#project">Project</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </ul>

          {/* hamburguesa mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-button"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
          >
            &#9776;
          </button>
        </nav>
      </header>

      {/* Menú mobile */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-list" id="mobile-nav">
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#project">Project</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </ul>
        </div>
      )}

      {/* keyframes específicos de header */}
      <style>
        {`
          @keyframes glowSweep {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </div>
  );
}

export default Header;

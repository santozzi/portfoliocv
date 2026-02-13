import { useState } from 'react';
import cv from '../data/cv.json';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { label: 'Sobre mí', href: '#hero' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Cursos', href: '#courses' },
    { label: 'Experiencia', href: '#experience' },
    { label: 'Habilidades', href: '#skills' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          &lt;{cv.personal.name.split(' ')[0]} /&gt;
        </div>

        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding: 1rem 0;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--accent);
          letter-spacing: 1px;
        }

        .nav ul {
          display: flex;
          gap: 2rem;
        }

        .nav a {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
        }

        .nav a:hover {
          color: var(--accent);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          flex-direction: column;
          gap: 5px;
        }

        .bar {
          width: 25px;
          height: 2px;
          background-color: var(--text-primary);
          transition: 0.3s;
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .mobile-toggle {
            display: flex;
          }

          .nav {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--bg-secondary);
            padding: 2rem;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
            pointer-events: none;
            z-index: -1;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          .nav.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }

          .nav ul {
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
          }

          .bar.open:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
          }
          .bar.open:nth-child(2) {
            opacity: 0;
          }
          .bar.open:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
          }
        }
      `}</style>
    </header>
  );
};

export default Header;

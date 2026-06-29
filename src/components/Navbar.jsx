import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Menú Móvil */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="#flota" onClick={toggleMenu}>Flota</a>
        <a href="#paquetes" onClick={toggleMenu}>Paquetes</a>
        <a href="#testimonios" onClick={toggleMenu}>Testimonios</a>
        <a href="#contacto" onClick={toggleMenu}>Contacto</a> 
        <a 
            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PHONE}`} 
            style={{ color: '#25D366' }} 
            target="_blank" 
            rel="noreferrer"
            >
            WhatsApp
        </a>
      </div>

      {/* Barra de Navegación Principal */}
      <header className={`nav ${scrolled ? 'scrolled' : ''}`} id="mainNav">
        <a className="nav-logo" href="#inicio">
          Beattle
          <span>Wedding Experience</span>
        </a>
        <ul className="nav-links">
          <li><a href="#flota">Flota</a></li>
          <li><a href="#paquetes">Paquetes</a></li>
          <li><a href="#testimonios">Testimonios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
        <a href="#contacto" class="nav-cta">Reservar</a>
        <button className="hamburger" onClick={toggleMenu} aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
      </header>
    </>
  );
}
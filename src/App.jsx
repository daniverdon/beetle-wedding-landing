import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import './App.css';

// Importación de imágenes desde la carpeta assets
import frontalImg from './assets/frontal.jpg';
import interiorImg from './assets/interior.jpg';
import lateralImg from './assets/lateral.jpg';
import marriedImg from './assets/married.jpg';
import floresImg from './assets/flores.jpg';
import gris1Img from './assets/gris1.jpg';
import { ShieldCheck, Flower, Sparkles, Camera, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [heroScale, setHeroScale] = useState(1);
  const [heroTranslate, setHeroTranslate] = useState(0);

  // Efecto Parallax para el Hero Background
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        setHeroTranslate(y * 0.3);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      e.target.reset();
    }, 3000);
  };

  return (
    <>
      <Navbar />

      {/* WhatsApp Flotante */}
      <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PHONE}?text=Hola%2C%20me%20interesa%20reservar%20el%20Beattle%20para%20mi%20boda`} 
        className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
        <span className="wa-tooltip">Escríbenos por WhatsApp</span>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div 
          className="hero-bg loaded" 
          style={{ 
            backgroundImage: `url(${frontalImg})`,
            transform: `translateY(${heroTranslate}px)`
          }}
        ></div>
        <div className="hero-vignette"></div>
        <div className="hero-content">
          <div className="hero-eyebrow">Sevilla &amp; Andalucía</div>
          <h1>Llega a tu boda<br />como en un <em>sueño</em></h1>
          <p className="hero-sub">Un Volkswagen Beetle clásico restaurado a mano, decorado con flores naturales, esperando por ti el día más especial de tu vida.</p>
          <div className="hero-actions">
            <a href="#contacto" className="btn-gold">Reservar Ahora</a>
            <a href="#flota" className="btn-ghost">Ver el Coche</a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>Descubrir</span>
        </div>
      </section>

      {/* WHY */}
      <section className="section why">
        <div className="why-inner">
          <div className="why-header">
            <div className="section-label">Por Qué Elegirnos</div>
            <h2 className="section-title" style={{ color: 'white' }}>Un recuerdo que<br />dura para siempre</h2>
          </div>
          <div className="why-grid">
            <div className="why-item">
              <div className="why-icon-container"><ShieldCheck size={28} strokeWidth={1.5} color="var(--gold-light)" /></div>
              <h3>Totalmente Asegurado</h3>
              <p>Vehículo con seguro completo y revisión técnica al día. Tranquilidad total para tu gran día.</p>
            </div>
            <div className="why-item">
              <div className="why-icon-container"><Flower size={28} strokeWidth={1.5} color="var(--gold-light)" /></div>
              <h3>Decoración Floral</h3>
              <p>Flores naturales de paniculata y eucalipto incluidas en todos los paquetes. Cambia según temporada.</p>
            </div>
            <div className="why-item">
              <div className="why-icon-container"><Sparkles size={28} strokeWidth={1.5} color="var(--gold-light)" /></div>
              <h3>Detalles Exclusivos</h3>
              <p>Chistera vintage en el interior, guirnalda "Just Married" y cinta de encaje artesanal.</p>
            </div>
            <div className="why-item">
              <div className="why-icon-container"><Camera size={28} strokeWidth={1.5} color="var(--gold-light)" /></div>
              <h3>Fotos Espectaculares</h3>
              <p>El Beetle de plata es el protagonista perfecto para tus fotos de boda. Un coche que se roba la escena.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FLEET / GALLERY */}
      <section className="section gallery" id="flota">
        <div className="gallery-inner">
          <div className="gallery-header">
            <div className="section-label">Nuestro Vehículo</div>
            <h2 className="section-title">El Beetle de Plata</h2>
            <p className="section-sub" style={{ marginTop: '16px' }}>Un Volkswagen Beetle de los años 60, restaurado con mimo durante años. Carrocería plateada, tapicería en marfil, llantas de perfil blanco y cromados originales.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-main">
              <div className="gallery-img">
                <img src={gris1Img} alt="Beetle lateral boda" loading="lazy" />
              </div>
            </div>
            <div className="gallery-side">
              <div className="gallery-img">
                <img src={frontalImg} alt="Beetle frontal" loading="lazy" />
              </div>
              <div className="gallery-img">
                <img src={interiorImg} alt="Interior del Beetle" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="gallery-caption-grid">
            <div className="gallery-img">
              <img src={floresImg} alt="Flores en puerta" loading="lazy" />
            </div>
            <div className="gallery-img">
              <img src={lateralImg} alt="Detalle lateral" loading="lazy" />
            </div>
            <div className="gallery-img">
              <img src={marriedImg} alt="Just Married" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="details-strip">
        <div className="detail-item">
          <div className="detail-num">60s</div>
          <div className="detail-label">Año de Fabricación</div>
        </div>
        <div className="detail-item">
          <div className="detail-num">100%</div>
          <div className="detail-label">Restaurado a Mano</div>
        </div>
        <div className="detail-item">
          <div className="detail-num">★ 5.0</div>
          <div className="detail-label">Valoración Media</div>
        </div>
        <div className="detail-item">
          <div className="detail-num">+200</div>
          <div className="detail-label">Bodas Realizadas</div>
        </div>
      </div>

      {/* PACKAGES */}
      <section className="section" id="paquetes">
        <div className="packages-inner">
          <div className="packages-header">
            <div className="section-label">Paquetes</div>
            <h2 className="section-title">Elige tu experiencia</h2>
            <p className="section-sub" style={{ margin: '16px auto 0', textAlign: 'center' }}>Todos los paquetes incluyen decoración floral, seguro y chófer de traje.</p>
          </div>
          <div className="pkg-grid">
            <div className="pkg">
              <div className="pkg-name">Esencial</div>
              <div className="pkg-price"><sup>desde </sup>250<sup>€</sup></div>
              <p className="pkg-desc">Perfecto para traslados puntuales en el día de la boda.</p>
              <ul className="pkg-list">
                <li>2 horas de servicio</li>
                <li>Chófer uniformado</li>
                <li>Decoración floral incluida</li>
                <li>Zona Sevilla y alrededores</li>
              </ul>
              <a href="#contacto" className="pkg-btn">Consultar</a>
            </div>
            <div className="pkg featured">
              <div className="pkg-tag">Más Elegido</div>
              <div className="pkg-name">Premium</div>
              <div className="pkg-price"><sup>desde </sup>350<sup>€</sup></div>
              <p className="pkg-desc">La experiencia completa para que no te falte nada.</p>
              <ul className="pkg-list">
                <li>4 horas de servicio</li>
                <li>Chófer uniformado</li>
                <li>Decoración floral premium</li>
                <li>Sesión de fotos con el coche</li>
                <li>Guirnalda Just Married</li>
              </ul>
              <a href="#contacto" className="pkg-btn">Reservar</a>
            </div>
            <div className="pkg">
              <div className="pkg-name">Día Completo</div>
              <div className="pkg-price"><sup>desde </sup>500<sup>€</sup></div>
              <p className="pkg-desc">El coche y chófer a tu disposición durante toda la jornada.</p>
              <ul className="pkg-list">
                <li>Servicio completo todo el día</li>
                <li>Traslados ilimitados</li>
                <li>Decoración personalizada</li>
                <li>Sesión de fotos incluida</li>
                <li>Fuera de Sevilla bajo consulta</li>
              </ul>
              <a href="#contacto" className="pkg-btn">Consultar</a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testi" id="testimonios">
        <div className="testi-inner">
          <div className="section-label">Opiniones</div>
          <h2 className="section-title">Lo que dicen las parejas</h2>
          <div className="testi-grid">
            <div className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">"El coche es una preciosidad. Todos nuestros invitados quedaron enamorados. El servicio, impecable de principio a fin."</p>
              <div className="testi-author">María &amp; Javier — Sevilla, 2024</div>
            </div>
            <div className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">"Las fotos con el Beetle son lo más especial de nuestro álbum de boda. Un detalle único que nos hizo diferentes."</p>
              <div className="testi-author">Lucía &amp; Andrés — Córdoba, 2024</div>
            </div>
            <div className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">"Reservamos con poca antelación y fueron muy flexibles. El chófer, encantador. Repetiríamos sin dudarlo."</p>
              <div className="testi-author">Elena &amp; Carlos — Huelva, 2025</div>
            </div>
          </div>
        </div>
      </section>

      {/* PODAS BANNER */}
      <div className="podas-banner">
        <p>¿Buscas más servicios para tu boda?</p>
        <a href="https://Bodas.net" className="podas-link" target="_blank" rel="noopener noreferrer">
          Descubre Bodas.net
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <p style={{ marginTop: '8px', fontSize: '.75rem' }}>Directorio de profesionales para tu boda perfecta</p>
      </div>

      {/* CONTACT */}
      <section className="section contact" id="contacto">
        <div className="contact-inner">
          <div className="contact-info">
            <div className="section-label" style={{ color: 'var(--gold)' }}>Contacto</div>
            <h2 className="section-title">Reserva tu fecha</h2>
            <p>Las fechas de verano se agotan rápido. Contáctanos ahora y asegura el Beetle para tu boda.</p>
            <div className="contact-detail">
              <div className="contact-icon-container"><Phone size={18} strokeWidth={2} color="var(--gold)" /></div>
              <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PHONE}`}>
                WhatsApp: +{import.meta.env.VITE_WHATSAPP_PHONE}
              </a>
            </div>
            <div className="contact-detail">
              <div className="contact-icon-container"><Mail size={18} strokeWidth={2} color="var(--gold)" /></div>
              <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`}>
                {import.meta.env.VITE_CONTACT_EMAIL}
              </a>
            </div>
            <div className="contact-detail">
              <div className="contact-icon-container"><MapPin size={18} strokeWidth={2} color="var(--gold)" /></div>
              <span style={{ color: 'rgba(255,255,255,.5)', fontSize: '.9rem' }}>Sevilla y toda Andalucía</span>
            </div>
          </div>
          
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" placeholder="Tu nombre" required />
              <input type="tel" placeholder="Teléfono / WhatsApp" required />
            </div>
            <input type="email" placeholder="Email" required />
            <input type="date" placeholder="Fecha de la boda" style={{ colorScheme: 'dark' }} />
            <select defaultValue="">
              <option value="" disabled>Paquete de interés</option>
              <option>Esencial – desde 295€</option>
              <option>Premium – desde 495€</option>
              <option>Día Completo – desde 795€</option>
              <option>Consulta personalizada</option>
            </select>
            <textarea placeholder="Cuéntanos sobre vuestra boda: lugar, hora, necesidades especiales..."></textarea>
            
            <button 
              type="submit" 
              className="form-submit" 
              style={formSubmitted ? { background: '#25D366' } : {}}
            >
              {formSubmitted ? '✓ Solicitud Enviada' : 'Enviar Solicitud'}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 The Beattle Wedding Experience. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="https://Bodas.net" target="_blank" rel="noreferrer">Bodas.net</a>
          <a href="#contacto">Contacto</a>
          <a href="#paquetes">Paquetes</a>
        </div>
      </footer>
    </>
  );
}
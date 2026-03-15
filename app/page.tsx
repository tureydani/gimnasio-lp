"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const logoLetters = "ARENAGYM".split("");
  const heroImages = [
    {
      src: "/images/img0.png",
      alt: "Entrenamiento en ARENAGYM",
    },
    {
      src: "/images/img1.png",
      alt: "Zona de fuerza en ARENAGYM",
    },
    {
      src: "/images/img2.png",
      alt: "Equipo funcional en ARENAGYM",
    },
    {
      src: "/images/img3.png",
      alt: "Sesion de cardio en ARENAGYM",
    },
    {
      src: "/images/img4.png",
      alt: "Entrenamiento guiado en ARENAGYM",
    },
    {
      src: "/images/img5.png",
      alt: "Zona de estiramiento en ARENAGYM",
    },
    {
      src: "/images/img6.png",
      alt: "Area de rendimiento en ARENAGYM",
    },
    {
      src: "/images/img7.png",
      alt: "Entrenamiento en ARENAGYM",
    },
  ];
  const [activeImage, setActiveImage] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const total = heroImages.length;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsFading(true);
      timeout = setTimeout(() => {
        setActiveImage((prev) => (prev + 1) % total);
        setIsFading(false);
      }, 450);

    }, 4000);

    return () => {
      clearInterval(interval);
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [heroImages.length]);

  return (
    <div className="page">
      <header className="header">
        <div className="container header-inner">
          <span className="logo" aria-label="ARENAGYM">
            <span className="logo-text" aria-hidden="true">
              {logoLetters.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="logo-letter"
                  style={{ animationDelay: `${index * 0.06}s` }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="logo-image">
              <img src="/images/logo.png" alt="Logo ARENAGYM" />
            </span>
          </span>
          <nav className="nav">
            <a href="#inicio">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M4 11l8-7 8 7" />
                <path d="M6 10.5V20h12v-9.5" />
              </svg>
              Inicio
            </a>
            <a href="#informacion">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 10v6" />
                <path d="M12 7h.01" />
              </svg>
              Informacion
            </a>
            <a href="#contacto">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M12 21s6-6.1 6-11a6 6 0 1 0-12 0c0 4.9 6 11 6 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Ubicacion
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div>
              <h1 className="hero-title glow-in">
                TU MEJOR VERSION EMPIEZA AQUI
                <span className="hero-title-sub">ARENA GYM</span>
              </h1>
              <p className="hero-subtitle reveal delay-1">
                Entrena con intensidad inteligente. Rutinas personalizadas,
                tecnologia de recuperacion y energia de comunidad para una
                mente clara en un cuerpo activo.
              </p>
              <div className="cta-group reveal delay-2">
                <a
                  className="btn-primary"
                  href="https://wa.me/XXXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                >
                  Empieza hoy
                </a>
                <a className="btn-outline" href="#informacion">
                  Ver servicios
                </a>
              </div>
            </div>

            <div className="hero-media reveal-slow delay-2">
              <img
                className={`hero-image${isFading ? " is-fading" : ""}`}
                src={heroImages[activeImage].src}
                alt={heroImages[activeImage].alt}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="informacion" className="section">
          <div className="container">
            <h2 className="section-title reveal">Informacion</h2>
            <p className="section-subtitle reveal delay-1">
              Programas creados para evolucionar tu rendimiento. Cada servicio
              incluye medicion de progreso, coaches especializados y atencion
              personalizada.
            </p>

            <div className="info-accordion">
              <details className="info-item" open>
                <summary className="info-summary">Planes o precios</summary>
                <div className="info-content">
                  <div className="plan-grid">
                    <article className="plan-card reveal delay-1">
                      <h4>Plan basico</h4>
                      <p className="plan-price">$20 / mes</p>
                      <ul>
                        <li>Acceso a maquinas</li>
                        <li>Rutinas basicas</li>
                      </ul>
                      <a className="plan-btn" href="#contacto">Elegir plan</a>
                    </article>

                    <article className="plan-card featured reveal delay-2">
                      <h4>Plan pro</h4>
                      <p className="plan-price">$35 / mes</p>
                      <ul>
                        <li>Entrenador personal</li>
                        <li>Rutinas avanzadas</li>
                        <li>Seguimiento</li>
                      </ul>
                      <a className="plan-btn" href="#contacto">Elegir plan</a>
                    </article>

                    <article className="plan-card reveal delay-3">
                      <h4>Plan elite</h4>
                      <p className="plan-price">$50 / mes</p>
                      <ul>
                        <li>Nutricionista</li>
                        <li>Clases exclusivas</li>
                        <li>Entrenador personal</li>
                      </ul>
                      <a className="plan-btn" href="#contacto">Elegir plan</a>
                    </article>
                  </div>
                </div>
              </details>

              <details className="info-item">
                <summary className="info-summary">Testimonios</summary>
                <div className="info-content">
                  <div className="testimonial-card reveal delay-1">
                    <span className="testimonial-stars">★★★★★</span>
                    <p>"Desde que entreno aqui baje 8kg en 3 meses"</p>
                    <span className="testimonial-author">— Carlos M.</span>
                  </div>
                </div>
              </details>

              <details className="info-item">
                <summary className="info-summary">Galeria del gimnasio</summary>
                <div className="info-content">
                  <div className="gallery-grid">
                    <div className="gallery-item">Maquinas</div>
                    <div className="gallery-item">Zona cardio</div>
                    <div className="gallery-item">Clases grupales</div>
                    <div className="gallery-item">Ambiente</div>
                  </div>
                </div>
              </details>

              <details className="info-item">
                <summary className="info-summary">Horarios</summary>
                <div className="info-content">
                  <div className="schedule-grid">
                    <div className="schedule-card">
                      <h4>Lunes - Viernes</h4>
                      <p>6:00 AM - 10:00 PM</p>
                    </div>
                    <div className="schedule-card">
                      <h4>Sabado</h4>
                      <p>7:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section id="contacto" className="section">
          <div className="container contact-grid">
            <div className="map-frame reveal delay-1">
              <div className="map-placeholder">Mapa / imagen de ubicacion</div>
            </div>
            <div className="glass reveal delay-2">
              <h2 className="section-title">Ubicacion y contacto</h2>
              <p className="section-subtitle">
                Encuentranos en el corazon de la ciudad. Estamos listos para
                recibirte con asesorias y visitas guiadas.
              </p>
              <div className="contact-list">
                <span>Direccion: Av. Energia 245, Zona Fitness</span>
                <span>Telefono: +51 987 654 321</span>
                <span>Email: hola@arenagym.com</span>
                <span>Horario: 6:00 - 22:00</span>
              </div>
              <div className="socials">
                <a className="social-btn" href="#" aria-label="Instagram">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.6"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.5" />
                    <circle cx="17" cy="7" r="1" />
                  </svg>
                </a>
                <a className="social-btn" href="#" aria-label="Facebook">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.6"
                  >
                    <path d="M14 7h3" />
                    <path d="M14 7v10" />
                    <path d="M10 12h4" />
                    <path d="M10 12v5" />
                    <path d="M10 7v5" />
                  </svg>
                </a>
                <a className="social-btn" href="#" aria-label="TikTok">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.6"
                  >
                    <path d="M14 5v9.5a3.5 3.5 0 1 1-2.5-3.3" />
                    <path d="M14 5c1.2 2 3.2 3 5 3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        ARENAGYM - Mente clara en cuerpo activo
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/59169536433"
        target="_blank"
        rel="noreferrer"
        aria-label="Reserva tu clase por WhatsApp"
      >
        Reserva por WhatsApp
      </a>
    </div>
  );
}

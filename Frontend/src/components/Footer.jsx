import React, { useState, useEffect } from "react";

export default function Footer({ logo, agrova, escudo, NAV_ITEMS = [] }) {
  const API_URL = "https://18.226.187.183.nip.io/api/";

  const [contacto, setContacto] = useState({
    correo: "",
    telefono: "",
  });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}contacto-info/`)
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setContacto({
            correo: data.correo || "agrosistema@barinas.gob.ve",
            telefono: data.telefono || "(0273) 300-0000",
          });
        }
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al obtener datos de contacto en el footer:", err);
        setContacto({
          correo: "agrosistema@barinas.gob.ve",
          telefono: "(0273) 300-0000",
        });
        setCargando(false);
      });
  }, [API_URL]);

  const correoMostrar = contacto.correo || "agrosistema@barinas.gob.ve";
  const telefonoMostrar = contacto.telefono || "(0273) 300-0000";

  return (
    <footer className="ft-root">
      <div className="ft-top-accent" aria-hidden="true" />

      <div className="ft-inner">
        {/* Columna 1 - Logos y descripción */}
        <div className="ft-brand-col">
          <div className="ft-logos">
            {logo && (
              <img
                src={logo}
                alt="Gobierno del Estado Barinas"
                className="ft-logo ft-logo-gov"
              />
            )}
            {escudo && (
              <img
                src={escudo}
                alt="Escudo institucional"
                className="ft-logo ft-logo-shield"
              />
            )}
            {agrova && (
              <img
                src={agrova}
                alt="Logo Agrova"
                className="ft-logo ft-logo-agrova"
              />
            )}
          </div>

          <p className="ft-desc">
            Sistema digital agropecuario del estado Barinas. Plataforma oficial
            para el registro y gestión de la actividad productiva del campo
            barinés.
          </p>

          <div className="ft-socials">
            <a href="#" aria-label="Facebook" className="ft-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="X / Twitter" className="ft-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="ft-social-btn">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="ft-social-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#ffffff" />
              </svg>
            </a>
          </div>
        </div>

        {/* Columna 2 - Navegación */}
        <div>
          <h4 className="ft-heading">Navegación</h4>
          <div className="ft-heading-rule" />
          <ul className="ft-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="ft-nav-link">
                  <span className="ft-nav-dot" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna 3 - Contacto rápido */}
        <div>
          <h4 className="ft-heading">Contacto</h4>
          <div className="ft-heading-rule" />
          <div className="ft-contact-list">
            <div className="ft-contact-item">
              <span className="ft-contact-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#136442"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              {cargando ? (
                <span className="ft-loading">Cargando...</span>
              ) : (
                <a href={`mailto:${correoMostrar}`} className="ft-contact-link">
                  {correoMostrar}
                </a>
              )}
            </div>

            <div className="ft-contact-item">
              <span className="ft-contact-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#136442"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .9h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </span>
              {cargando ? (
                <span className="ft-loading">Cargando...</span>
              ) : (
                <span className="ft-contact-text">{telefonoMostrar}</span>
              )}
            </div>

            <div className="ft-contact-item">
              <span className="ft-contact-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#136442"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="ft-contact-text">
                Barinas, Estado Barinas, Venezuela
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="ft-bottom-wrap">
        <div className="ft-bottom">
          <span>
            © 2026 Sistema Digital Agropecuario, Estado Barinas. Todos los
            derechos reservados.
          </span>
          <span className="ft-bottom-tag">Agrova · MPPAT Barinas</span>
        </div>
      </div>

      <style>{`
        .ft-root {
          background: linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%);
          color: #555;
          font-family: 'Poppins', sans-serif;
          border-top: 1px solid #e2ece6;
        }
        .ft-top-accent {
          height: 4px;
          width: 100%;
          background: linear-gradient(90deg, #082e1e 0%, #136442 50%, #589e38 100%);
        }
        .ft-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 48px 16px 38px;
          display: grid;
          grid-template-columns: 1.35fr 0.9fr 1.1fr;
          gap: 36px;
          box-sizing: border-box;
        }
        .ft-logos {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 16px;
          padding-bottom: 14px;
          border-bottom: 1px solid #ebf2ed;
        }
        .ft-logo {
          object-fit: contain;
          border-radius: 6px;
          background: #ffffff;
        }
        .ft-logo-gov {
          height: 44px;
          max-width: 110px;
        }
        .ft-logo-shield {
          height: 38px;
          max-width: 64px;
        }
        .ft-logo-agrova {
          height: 40px;
          max-width: 120px;
        }
        .ft-desc {
          font-size: 13.5px;
          line-height: 1.75;
          color: #64748b;
          max-width: 340px;
          margin: 0;
        }
        .ft-socials {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }
        .ft-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #f0f5f2;
          border: 1px solid #dce8e1;
          color: #1b4332;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
        }
        .ft-social-btn:hover {
          background: #136442;
          border-color: #136442;
          color: #ffffff;
          transform: translateY(-2px);
        }
        .ft-heading {
          color: #1b4332;
          font-size: 13.5px;
          font-weight: 700;
          margin: 0 0 8px;
          text-transform: uppercase;
          letter-spacing: 1.2px;
        }
        .ft-heading-rule {
          width: 34px;
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #136442, #86efac);
          margin-bottom: 16px;
        }
        .ft-nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ft-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #55655d;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .ft-nav-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #86efac;
          transition: background-color 0.2s ease;
        }
        .ft-nav-link:hover {
          color: #136442;
          transform: translateX(3px);
        }
        .ft-nav-link:hover .ft-nav-dot {
          background: #16a34a;
        }
        .ft-contact-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ft-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .ft-contact-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: #dcfce7;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .ft-contact-link,
        .ft-contact-text {
          color: #475569;
          font-size: 13px;
          line-height: 1.5;
          word-break: break-word;
        }
        .ft-contact-link {
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .ft-contact-link:hover {
          color: #136442;
        }
        .ft-loading {
          font-size: 12.5px;
          color: #94a3b8;
          line-height: 30px;
        }
        .ft-bottom-wrap {
          border-top: 1px solid #e2ece6;
          padding: 0 16px;
        }
        .ft-bottom {
          max-width: 1120px;
          margin: 0 auto;
          padding: 16px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 12px;
          color: #64748b;
        }
        .ft-bottom-tag {
          font-weight: 600;
          color: #136442;
        }
        @media (max-width: 900px) {
          .ft-inner {
            grid-template-columns: 1fr 1fr;
          }
          .ft-brand-col {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 600px) {
          .ft-inner {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .ft-bottom {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
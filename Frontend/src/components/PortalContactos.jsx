import React, { useState, useEffect, useRef } from "react";

export default function PortalContactos() {
  const API_URL = "https://18.226.187.183.nip.io/api/";

  const [contacto, setContacto] = useState({
    correo: "",
    telefono: "",
  });
  const [cargando, setCargando] = useState(true);
  const [visible, setVisible] = useState(false);
  const [copiado, setCopiado] = useState(null);

  const sectionRef = useRef(null);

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
        console.error("Error al obtener datos de contacto públicos:", err);
        setContacto({
          correo: "agrosistema@barinas.gob.ve",
          telefono: "(0273) 300-0000",
        });
        setCargando(false);
      });
  }, [API_URL]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const copiarDato = async (campo, valor) => {
    if (!valor) return;
    try {
      await navigator.clipboard.writeText(valor);
      setCopiado(campo);
      setTimeout(() => {
        setCopiado((actual) => (actual === campo ? null : actual));
      }, 1800);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  const correoMostrar = contacto.correo || "agrosistema@barinas.gob.ve";
  const telefonoMostrar = contacto.telefono || "(0273) 300-0000";

  return (
    <section
      id="contactos"
      ref={sectionRef}
      className={`ct-section ${visible ? "is-visible" : ""}`}
    >
      <div className="ct-inner">
        {/* Encabezado */}
        <div className="ct-header">
          <span className="ct-badge">Contacto</span>
          <h2 className="ct-title">
            ¿Tienes alguna <span className="ct-title-accent">pregunta?</span>
          </h2>
          <div className="ct-divider" />
          <p className="ct-subtitle">
            Estamos disponibles para orientarte sobre el uso del sistema
            agropecuario del estado Barinas.
          </p>
        </div>

        {/* Tarjetas */}
        <div className="ct-grid">
          {/* Correo */}
          <article className="ct-card" style={{ transitionDelay: "0.05s" }}>
            <div className="ct-card-top">
              <div className="ct-icon-box">
                <svg
                  width="22"
                  height="22"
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
              </div>
              {!cargando && (
                <button
                  type="button"
                  onClick={() => copiarDato("correo", correoMostrar)}
                  className={`ct-copy-btn ${copiado === "correo" ? "is-copied" : ""}`}
                  aria-label="Copiar correo electrónico"
                >
                  {copiado === "correo" ? "✓ Copiado" : "Copiar"}
                </button>
              )}
            </div>

            <span className="ct-label">Correo electrónico</span>

            {cargando ? (
              <div className="ct-skeleton" />
            ) : (
              <a href={`mailto:${correoMostrar}`} className="ct-value ct-link">
                {correoMostrar}
              </a>
            )}
            <span className="ct-hint">Atención institucional y soporte</span>
          </article>

          {/* Teléfono */}
          <article className="ct-card" style={{ transitionDelay: "0.14s" }}>
            <div className="ct-card-top">
              <div className="ct-icon-box">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#136442"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .9h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              {!cargando && (
                <button
                  type="button"
                  onClick={() => copiarDato("telefono", telefonoMostrar)}
                  className={`ct-copy-btn ${copiado === "telefono" ? "is-copied" : ""}`}
                  aria-label="Copiar teléfono"
                >
                  {copiado === "telefono" ? "✓ Copiado" : "Copiar"}
                </button>
              )}
            </div>

            <span className="ct-label">Teléfono</span>

            {cargando ? (
              <div className="ct-skeleton" />
            ) : (
              <a href={`tel:${telefonoMostrar}`} className="ct-value ct-link">
                {telefonoMostrar}
              </a>
            )}
            <span className="ct-hint">Línea directa de orientación</span>
          </article>

          {/* Ubicación */}
          <article className="ct-card" style={{ transitionDelay: "0.23s" }}>
            <div className="ct-card-top">
              <div className="ct-icon-box">
                <svg
                  width="22"
                  height="22"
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
              </div>
            </div>

            <span className="ct-label">Ubicación</span>
            <span className="ct-value">
              Barinas, Estado Barinas
              <br />
              Venezuela
            </span>
            <span className="ct-hint">Sede operativa regional</span>
          </article>
        </div>
      </div>

      <style>{`
        .ct-section {
          padding: 72px 16px;
          background: linear-gradient(180deg, #f5f7f5 0%, #ebf2ed 100%);
          font-family: 'Poppins', sans-serif;
          box-sizing: border-box;
        }
        .ct-inner {
          max-width: 980px;
          margin: 0 auto;
        }
        .ct-header {
          text-align: center;
          margin-bottom: 42px;
        }
        .ct-badge {
          display: inline-block;
          background: #dcfce7;
          color: #136442;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 999px;
        }
        .ct-title {
          color: #1b4332;
          font-size: clamp(24px, 4vw, 34px);
          font-weight: 700;
          margin: 12px 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.18;
        }
        .ct-title-accent {
          color: #589e38;
        }
        .ct-divider {
          width: 54px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #136442, #86efac);
          margin: 0 auto 14px;
        }
        .ct-subtitle {
          color: #55655d;
          font-size: 15px;
          line-height: 1.7;
          max-width: 540px;
          margin: 0 auto;
        }
        .ct-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 22px;
        }
        .ct-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #dce8e1;
          border-radius: 18px;
          padding: 26px 24px;
          box-shadow: 0 10px 28px rgba(19, 100, 66, 0.06);
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.25s ease,
                      border-color 0.25s ease;
        }
        .ct-section.is-visible .ct-card {
          opacity: 1;
          transform: translateY(0);
        }
        .ct-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #136442, #589e38, #86efac);
          opacity: 0;
          transition: opacity 0.25s ease;
        }
        .ct-card:hover {
          transform: translateY(-5px);
          border-color: #bbf7d0;
          box-shadow: 0 18px 36px rgba(19, 100, 66, 0.12);
        }
        .ct-section.is-visible .ct-card:hover {
          transform: translateY(-5px);
        }
        .ct-card:hover::before {
          opacity: 1;
        }
        .ct-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 4px;
        }
        .ct-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%);
          border: 1px solid #bbf7d0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease;
        }
        .ct-card:hover .ct-icon-box {
          transform: scale(1.06);
        }
        .ct-copy-btn {
          border: 1px solid #d1e3d8;
          background: #f8fbf9;
          color: #136442;
          font-family: inherit;
          font-size: 11.5px;
          font-weight: 600;
          padding: 5px 11px;
          border-radius: 999px;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .ct-copy-btn:hover {
          background: #136442;
          color: #ffffff;
          border-color: #136442;
        }
        .ct-copy-btn.is-copied {
          background: #16a34a;
          color: #ffffff;
          border-color: #16a34a;
        }
        .ct-label {
          font-size: 11.5px;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          font-weight: 700;
        }
        .ct-value {
          color: #1b4332;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
        }
        .ct-link {
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .ct-link:hover {
          color: #589e38;
        }
        .ct-hint {
          margin-top: auto;
          padding-top: 8px;
          font-size: 12.5px;
          color: #64748b;
        }
        .ct-skeleton {
          height: 24px;
          width: 78%;
          border-radius: 8px;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: ctShimmer 1.3s infinite;
        }
        @keyframes ctShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </section>
  );
}
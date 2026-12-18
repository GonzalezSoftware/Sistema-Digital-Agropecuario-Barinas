import React, { useState, useEffect, useCallback } from "react";

const SOLUTIONS = [
  {
    img: "https://images.unsplash.com/photo-1591389703635-e15a07b842d7?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Catastro y Georreferenciación",
    titleLead: "Registro de",
    titleAccent: "Predios",
    desc: "Administra información catastral, ubicación y gestión de terrenos.",
    bullets: ["Datos legales y linderos", "Identificación rápida por productor"],
  },
  {
    img: "https://images.unsplash.com/photo-1454179083322-198bb4daae41?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Sector Pecuario",
    titleLead: "Producción",
    titleAccent: "Animal",
    desc: "Control de inventario ganadero, reproducción y rendimiento.",
    bullets: ["Seguimiento por rebaño", "Historial sanitario y productivo"],
  },
  {
    img: "https://images.unsplash.com/photo-1554402100-8d1d9f3dff80?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Sector Agrícola",
    titleLead: "Producción",
    titleAccent: "Vegetal",
    desc: "Gestión de ciclos de siembra, cosechas e insumos agrícolas.",
    bullets: ["Planificación por rubro", "Control de hectáreas y rendimientos"],
  },
  {
    img: "https://images.unsplash.com/flagged/photo-1553267252-d100936057c1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Inteligencia Territorial",
    titleLead: "Estadísticas",
    titleAccent: "en vivo",
    desc: "Gráficos visuales y análisis de la actividad agropecuaria.",
    bullets: ["Comparativas municipales", "Indicadores listos para decisión"],
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661389248634-912a0e92b85d?q=80&w=1467&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Documentación Oficial",
    titleLead: "Reportes",
    titleAccent: "técnicos",
    desc: "Generación de informes detallados de la actividad agropecuaria.",
    bullets: ["Exportación estructurada", "Trazabilidad institucional"],
  },
  {
    img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Sincronización Continua",
    titleLead: "Actualización",
    titleAccent: "de Predio",
    desc: "Modifica datos catastrales e información pecuaria y vegetal en tiempo real.",
    bullets: ["Cambios sin duplicados", "Registro vigente para el MPPAT"],
  },
];

const INTERVALO_MS = 4800;

export default function PortalSolucionesIntegrales() {
  const [activo, setActivo] = useState(0);
  const [pausadoPorHover, setPausadoPorHover] = useState(false);
  const [pausadoManual, setPausadoManual] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const pausado = pausadoPorHover || pausadoManual;

  const irA = useCallback((idx) => {
    const total = SOLUTIONS.length;
    const normalizado = ((idx % total) + total) % total;
    setActivo(normalizado);
    setAnimKey((k) => k + 1);
  }, []);

  const siguiente = useCallback(() => {
    irA(activo + 1);
  }, [activo, irA]);

  const anterior = useCallback(() => {
    irA(activo - 1);
  }, [activo, irA]);

  useEffect(() => {
    if (pausado) return;
    const timer = setInterval(() => {
      siguiente();
    }, INTERVALO_MS);
    return () => clearInterval(timer);
  }, [pausado, siguiente]);

  const actual = SOLUTIONS[activo];
  const tituloCompleto = `${actual.titleLead} ${actual.titleAccent}`;
  const numeroFormateado = String(activo + 1).padStart(2, "0");
  const totalFormateado = String(SOLUTIONS.length).padStart(2, "0");

  return (
    <section
      aria-label="Soluciones integrales del sistema"
      style={{
        padding: "64px 16px",
        background: "linear-gradient(180deg, #f8faf9 0%, #eef5f1 100%)",
        fontFamily: "'Poppins', sans-serif",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Encabezado */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <span
            style={{
              display: "inline-block",
              color: "#136442",
              backgroundColor: "#dcfce7",
              fontSize: "11.5px",
              fontWeight: 700,
              letterSpacing: "1.8px",
              textTransform: "uppercase",
              padding: "5px 14px",
              borderRadius: "999px",
            }}
          >
            Soluciones Integrales
          </span>
          <h2 className="sol-section-title">
            ¿Qué puedes{" "}
            <span className="sol-title-accent">gestionar hoy?</span>
          </h2>
          <div className="sol-divider sol-divider-center" />
          <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>
            Pasa el cursor o usa el botón de pausa para detener la transición mientras lees.
          </p>
        </div>

        {/* Escenario principal del carrusel */}
        <div
          className="sol-stage-wrapper"
          onMouseEnter={() => setPausadoPorHover(true)}
          onMouseLeave={() => setPausadoPorHover(false)}
          onTouchStart={() => setPausadoPorHover(true)}
          onTouchEnd={() => setPausadoPorHover(false)}
        >
          <button
            type="button"
            className="sol-nav-btn sol-nav-prev"
            onClick={anterior}
            aria-label="Solución anterior"
          >
            &#8249;
          </button>

          <div key={`${activo}-${animKey}`} className="sol-card-grande sol-enter">
            {/* Columna de imagen (tamaño fijo uniforme) */}
            <div className="sol-media">
              <img
                src={actual.img}
                alt={tituloCompleto}
                className="sol-img-kenburns"
              />
              <div className="sol-media-overlay" />
              <div className="sol-counter-badge">
                <strong>{numeroFormateado}</strong>
                <span>/ {totalFormateado}</span>
              </div>
            </div>

            {/* Columna de contenido */}
            <div className="sol-info">
              <div className="sol-info-body">
                <span className="sol-tag">{actual.tag}</span>
                <h3 className="sol-title">
                  {actual.titleLead}{" "}
                  <span className="sol-title-accent">{actual.titleAccent}</span>
                </h3>
                <div className="sol-divider" />
                <p className="sol-desc">{actual.desc}</p>

                <ul className="sol-bullets">
                  {actual.bullets.map((b) => (
                    <li key={b}>
                      <span className="sol-check">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sol-footer-controls">
                <button
                  type="button"
                  className={`sol-pause-btn ${pausadoManual ? "is-paused" : ""}`}
                  onClick={() => setPausadoManual((p) => !p)}
                  aria-pressed={pausadoManual}
                >
                  {pausadoManual ? "▶ Reanudar carrusel" : "❚❚ Pausar lectura"}
                </button>
                {pausadoPorHover && !pausadoManual && (
                  <span className="sol-hover-hint">Pausado al pasar el cursor</span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="sol-nav-btn sol-nav-next"
            onClick={siguiente}
            aria-label="Siguiente solución"
          >
            &#8250;
          </button>
        </div>

        {/* Puntos indicadores con progreso en verde */}
        <div
          className="sol-dots"
          role="tablist"
          aria-label="Seleccionar solución"
          onMouseEnter={() => setPausadoPorHover(true)}
          onMouseLeave={() => setPausadoPorHover(false)}
        >
          {SOLUTIONS.map((item, idx) => {
            const esActivo = idx === activo;
            const etiqueta = `${item.titleLead} ${item.titleAccent}`;
            return (
              <button
                key={etiqueta}
                type="button"
                role="tab"
                aria-selected={esActivo}
                aria-label={`Ver ${etiqueta}`}
                onClick={() => irA(idx)}
                className={`sol-dot ${esActivo ? "is-active" : ""}`}
              >
                {esActivo && (
                  <span
                    key={`prog-${activo}-${animKey}`}
                    className="sol-dot-fill"
                    style={{
                      animationDuration: `${INTERVALO_MS}ms`,
                      animationPlayState: pausado ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        .sol-section-title {
          color: #1b4332;
          font-size: clamp(24px, 4vw, 34px);
          margin: 12px 0 10px;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.18;
        }
        .sol-title-accent {
          color: #589e38;
        }
        .sol-divider {
          width: 54px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #136442, #86efac);
          margin-bottom: 16px;
        }
        .sol-divider-center {
          margin: 0 auto 14px;
        }
        .sol-stage-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sol-card-grande {
          width: 100%;
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          height: 430px;
          background: #ffffff;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid #dce8e1;
          box-shadow: 0 20px 45px rgba(19, 100, 66, 0.1);
          box-sizing: border-box;
        }
        .sol-enter {
          animation: solFadeSlide 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes solFadeSlide {
          from {
            opacity: 0.15;
            transform: translateX(22px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        .sol-media {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #0d3b27;
        }
        .sol-img-kenburns {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          animation: solZoom ${INTERVALO_MS + 900}ms ease-out forwards;
        }
        @keyframes solZoom {
          from { transform: scale(1); }
          to { transform: scale(1.07); }
        }
        .sol-media-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(8, 46, 30, 0.12) 0%,
            rgba(8, 46, 30, 0.52) 100%
          );
          pointer-events: none;
        }
        .sol-counter-badge {
          position: absolute;
          bottom: 18px;
          left: 18px;
          background: rgba(8, 46, 30, 0.82);
          backdrop-filter: blur(6px);
          color: #ecfdf5;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 13px;
          display: flex;
          align-items: baseline;
          gap: 4px;
        }
        .sol-counter-badge strong {
          color: #86efac;
          font-size: 16px;
        }
        .sol-info {
          height: 100%;
          padding: 34px 38px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          box-sizing: border-box;
          overflow-y: auto;
        }
        .sol-info-body {
          min-width: 0;
        }
        .sol-tag {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #16a34a;
        }
        .sol-title {
          color: #1b4332;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          margin: 10px 0 10px;
          line-height: 1.18;
          letter-spacing: -0.02em;
        }
        .sol-desc {
          color: #475569;
          font-size: 15px;
          line-height: 1.65;
          margin: 0 0 20px;
        }
        .sol-bullets {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .sol-bullets li {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #1e293b;
          font-size: 13.5px;
          font-weight: 500;
        }
        .sol-check {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #dcfce7;
          color: #15803d;
          font-size: 12px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .sol-footer-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          flex-shrink: 0;
        }
        .sol-pause-btn {
          border: 1.5px solid #16a34a;
          background: #f0fdf4;
          color: #136442;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          padding: 9px 16px;
          border-radius: 10px;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
        }
        .sol-pause-btn:hover {
          background: #16a34a;
          color: #ffffff;
          transform: translateY(-1px);
        }
        .sol-pause-btn.is-paused {
          background: #136442;
          color: #ffffff;
          border-color: #136442;
        }
        .sol-hover-hint {
          font-size: 12px;
          color: #64748b;
        }
        .sol-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: none;
          background: #136442;
          color: #ffffff;
          font-size: 26px;
          line-height: 1;
          cursor: pointer;
          box-shadow: 0 10px 24px rgba(19, 100, 66, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .sol-nav-prev { left: -20px; }
        .sol-nav-next { right: -20px; }
        .sol-nav-btn:hover {
          background: #0d4a2f;
          transform: translateY(-50%) scale(1.06);
        }
        .sol-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 22px;
        }
        .sol-dot {
          position: relative;
          width: 12px;
          height: 12px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background: #cbd5e1;
          cursor: pointer;
          overflow: hidden;
          transition: width 0.3s ease, background-color 0.25s ease;
        }
        .sol-dot:hover {
          background: #86efac;
        }
        .sol-dot.is-active {
          width: 44px;
          background: #dcfce7;
        }
        .sol-dot-fill {
          position: absolute;
          inset: 0 auto 0 0;
          width: 100%;
          background: #16a34a;
          transform-origin: left center;
          animation: solProgress linear forwards;
        }
        @keyframes solProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @media (max-width: 860px) {
          .sol-card-grande {
            grid-template-columns: 1fr;
            grid-template-rows: 250px 330px;
            height: 580px;
          }
          .sol-info {
            padding: 24px 22px;
          }
          .sol-nav-prev { left: 8px; top: 125px; }
          .sol-nav-next { right: 8px; top: 125px; }
          .sol-nav-btn {
            width: 38px;
            height: 38px;
            font-size: 22px;
          }
        }

        @media (max-width: 520px) {
          .sol-card-grande {
            grid-template-rows: 210px 350px;
            height: 560px;
          }
          .sol-nav-prev { left: 8px; top: 105px; }
          .sol-nav-next { right: 8px; top: 105px; }
        }
      `}</style>
    </section>
  );
}
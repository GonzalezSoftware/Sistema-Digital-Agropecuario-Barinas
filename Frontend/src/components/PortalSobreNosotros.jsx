import React, { useEffect, useRef, useState } from "react";

const PILARES = [
  {
    titulo: "Cobertura total",
    detalle: "Desde pequeños productores hasta grandes fincas.",
  },
  {
    titulo: "Datos centralizados",
    detalle: "Predios, rubros y estadísticas en un solo flujo.",
  },
  {
    titulo: "Gestión ágil",
    detalle: "Información lista para decisiones del sector.",
  },
];

export default function PortalSobreNosotros() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre-nosotros"
      ref={sectionRef}
      className={`sn-section ${visible ? "is-visible" : ""}`}
    >
      <div className="sn-inner">
        <div className="sn-grid">
          {/* Columna de texto */}
          <div className="sn-content">
            <span className="sn-badge">Sobre Nosotros</span>

            <h2 className="sn-title">
              Tecnología al servicio{" "}
              <span className="sn-title-accent">del campo barinés</span>
            </h2>

            <div className="sn-divider" />

            <p className="sn-lead">
              Somos un sistema digital diseñado para modernizar la gestión
              agropecuaria del estado Barinas. Centralizamos la información de
              predios, producción y estadísticas en un solo lugar, accesible
              para productores de todas las escalas, desde el pequeño agricultor
              hasta las grandes explotaciones ganaderas.
            </p>

            <p className="sn-copy">
              Barinas, tierra llanera y de gran vocación agropecuaria, merece
              una herramienta a la altura de su potencial productivo.
            </p>

            <div className="sn-pillars">
              {PILARES.map((pilar) => (
                <div key={pilar.titulo} className="sn-pillar-card">
                  <span className="sn-pillar-dot" />
                  <div>
                    <strong className="sn-pillar-title">{pilar.titulo}</strong>
                    <p className="sn-pillar-desc">{pilar.detalle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Columna visual */}
          <div className="sn-media-column">
            <div className="sn-frame-accent" aria-hidden="true" />
            <div className="sn-media-card">
              <img
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=85"
                alt="Campo agropecuario del estado Barinas"
                className="sn-img"
              />
              <div className="sn-img-overlay" />

              <div className="sn-floating-tag">
                <span className="sn-pulse-dot" />
                <div>
                  <span className="sn-floating-kicker">Identidad territorial</span>
                  <strong className="sn-floating-value">
                    Estado Barinas · Llanos Venezolanos
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sn-section {
          padding: 76px 20px;
          background: linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%);
          font-family: 'Poppins', sans-serif;
          overflow: hidden;
          box-sizing: border-box;
        }
        .sn-inner {
          max-width: 1120px;
          margin: 0 auto;
        }
        .sn-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 48px;
        }
        .sn-content {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sn-section.is-visible .sn-content {
          opacity: 1;
          transform: translateY(0);
        }
        .sn-badge {
          display: inline-block;
          background: #dcfce7;
          color: #136442;
          font-weight: 700;
          font-size: 11.5px;
          text-transform: uppercase;
          letter-spacing: 1.6px;
          padding: 5px 13px;
          border-radius: 999px;
        }
        .sn-title {
          color: #1b4332;
          font-size: clamp(26px, 3.8vw, 36px);
          font-weight: 700;
          margin: 14px 0 12px;
          line-height: 1.18;
          letter-spacing: -0.02em;
        }
        .sn-title-accent {
          color: #589e38;
        }
        .sn-divider {
          width: 54px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #136442, #86efac);
          margin-bottom: 20px;
        }
        .sn-lead {
          color: #334155;
          font-size: 15.5px;
          line-height: 1.75;
          margin: 0;
        }
        .sn-copy {
          color: #475569;
          font-size: 14.5px;
          line-height: 1.7;
          margin: 14px 0 0;
          padding-left: 14px;
          border-left: 3px solid #86efac;
        }
        .sn-pillars {
          margin-top: 26px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }
        .sn-pillar-card {
          background: #ffffff;
          border: 1px solid #e2ece6;
          border-radius: 14px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          box-shadow: 0 6px 18px rgba(19, 100, 66, 0.04);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .sn-pillar-card:hover {
          transform: translateY(-4px);
          border-color: #86efac;
          box-shadow: 0 14px 26px rgba(19, 100, 66, 0.1);
        }
        .sn-pillar-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #16a34a;
        }
        .sn-pillar-title {
          display: block;
          color: #1b4332;
          font-size: 13px;
          font-weight: 700;
        }
        .sn-pillar-desc {
          margin: 3px 0 0;
          color: #64748b;
          font-size: 11.5px;
          line-height: 1.45;
        }

        .sn-media-column {
          position: relative;
          opacity: 0;
          transform: translateX(28px) scale(0.98);
          transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.12s,
                      transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.12s;
        }
        .sn-section.is-visible .sn-media-column {
          opacity: 1;
          transform: translateX(0) scale(1);
        }
        .sn-frame-accent {
          position: absolute;
          inset: 16px -14px -16px 14px;
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(88, 158, 56, 0.22), rgba(19, 100, 66, 0.12));
          z-index: 0;
          transition: transform 0.35s ease;
        }
        .sn-media-column:hover .sn-frame-accent {
          transform: translate(-4px, -4px);
        }
        .sn-media-card {
          position: relative;
          z-index: 1;
          border-radius: 22px;
          overflow: hidden;
          height: 390px;
          width: 100%;
          box-shadow: 0 22px 45px rgba(15, 23, 42, 0.14);
          background: #0d3b27;
        }
        .sn-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sn-media-card:hover .sn-img {
          transform: scale(1.06);
        }
        .sn-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(8, 46, 30, 0.05) 35%,
            rgba(8, 46, 30, 0.78) 100%
          );
          pointer-events: none;
        }
        .sn-floating-tag {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 14px;
          background: rgba(8, 46, 30, 0.78);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(134, 239, 172, 0.28);
          color: #ffffff;
        }
        .sn-pulse-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #86efac;
          box-shadow: 0 0 0 0 rgba(134, 239, 172, 0.7);
          animation: snPulse 2.2s infinite;
          flex-shrink: 0;
        }
        @keyframes snPulse {
          0% { box-shadow: 0 0 0 0 rgba(134, 239, 172, 0.65); }
          70% { box-shadow: 0 0 0 10px rgba(134, 239, 172, 0); }
          100% { box-shadow: 0 0 0 0 rgba(134, 239, 172, 0); }
        }
        .sn-floating-kicker {
          display: block;
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 1.1px;
          color: #bbf7d0;
          font-weight: 600;
        }
        .sn-floating-value {
          display: block;
          font-size: 13.5px;
          font-weight: 600;
          color: #ffffff;
        }

        @media (max-width: 900px) {
          .sn-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .sn-pillars {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .sn-section {
            padding: 52px 16px;
          }
          .sn-pillars {
            grid-template-columns: 1fr;
          }
          .sn-media-card {
            height: 290px;
          }
          .sn-frame-accent {
            inset: 10px -8px -10px 8px;
          }
        }
      `}</style>
    </section>
  );
}
import React from "react";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1594771804886-a933bb2d609b?q=80&w=1182&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

export default function PortalHero() {
  return (
    <section
      className="portal-hero-container"
      style={{
        position: "relative",
        minHeight: "530px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(115deg, #082e1e 0%, #136442 52%, #0e4b31 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Capa decorativa sutil de luz */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 18% 25%, rgba(134, 239, 172, 0.14), transparent 48%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Imagen de fondo con recorte diagonal y degradado de integración */}
      <div className="hero-media-wrapper" style={{ zIndex: 1 }}>
        <img
          src={HERO_IMAGE_URL}
          alt="Paisaje agropecuario y campos abiertos"
          className="hero-bg-img"
        />
        <div className="hero-img-overlay" />
      </div>

      {/* Contenido principal */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "64px 80px",
          maxWidth: "600px",
        }}
      >
        <div
          className="hero-badge"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255, 255, 255, 0.12)",
            border: "1px solid rgba(134, 239, 172, 0.3)",
            borderRadius: "999px",
            padding: "6px 14px",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              backgroundColor: "#86efac",
            }}
          />
          <span
            style={{
              color: "#dcfce7",
              fontSize: "11.5px",
              fontWeight: 600,
              letterSpacing: "1.4px",
              textTransform: "uppercase",
            }}
          >
            MPPAT · Estado Barinas
          </span>
        </div>

        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 4.6vw, 44px)",
            fontWeight: 700,
            lineHeight: 1.15,
            margin: "0 0 18px",
            letterSpacing: "-0.02em",
          }}
        >
          Sistema Agropecuario
          <br />
          <span style={{ color: "#86efac" }}>del Estado Barinas</span>
        </h1>

        <p
          style={{
            color: "rgba(255, 255, 255, 0.88)",
            fontSize: "15px",
            lineHeight: 1.7,
            margin: "0 0 34px",
            maxWidth: "510px",
          }}
        >
          Registro y control de predios, seguimiento de producción animal y
          vegetal, y consulta de indicadores del{" "}
          <strong style={{ color: "#fff", fontWeight: 600 }}>
            Estado Barinas
          </strong>{" "}
          en un sistema ágil y centralizado para el sector productivo.
        </p>

        <div
          className="hero-buttons"
          style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}
        >
          <a href="../Predios" className="hero-btn-primary">
            Registrar Predio
          </a>
          <a href="#sobre-nosotros" className="hero-btn-secondary">
            Saber más
          </a>
        </div>
      </div>

      {/* Estilos y animaciones */}
      <style>{`
        .hero-media-wrapper {
          position: absolute;
          right: 0;
          top: 0;
          width: 54%;
          height: 100%;
          clip-path: polygon(10% 0%, 100% 0%, 100% 100%, 0% 100%);
        }
        .hero-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.62;
          display: block;
        }
        .hero-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(19, 100, 66, 0.85) 0%,
            rgba(19, 100, 66, 0.25) 45%,
            rgba(8, 46, 30, 0.35) 100%
          );
          pointer-events: none;
        }
        .hero-btn-primary {
          background-color: #ffffff;
          color: #136442;
          padding: 13px 28px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .hero-btn-primary:hover {
          background-color: #f0fdf4;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.24);
        }
        .hero-btn-secondary {
          border: 1.5px solid rgba(255, 255, 255, 0.65);
          background-color: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          padding: 13px 28px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .hero-btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.14);
          border-color: #ffffff;
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .hero-content {
            padding: 52px 32px !important;
            max-width: 100% !important;
          }
          .hero-media-wrapper {
            width: 100%;
            clip-path: none;
          }
          .hero-bg-img {
            opacity: 0.26;
          }
          .hero-img-overlay {
            background: linear-gradient(
              180deg,
              rgba(8, 46, 30, 0.72) 0%,
              rgba(19, 100, 66, 0.88) 100%
            );
          }
        }

        @media (max-width: 768px) {
          .portal-hero-container {
            min-height: 460px !important;
            text-align: center;
          }
          .hero-content {
            padding: 44px 20px !important;
            width: 100%;
          }
          .hero-badge {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-content p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-btn-primary,
          .hero-btn-secondary {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
    </section>
  );
}
import React from "react";

const PREDIOS_HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=80";

export default function PrediosProduccionHero() {
  return (
    <section
      className="predios-hero-container"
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

      {/* Imagen lateral con recorte diagonal y degradado de integración */}
      <div className="predios-media-wrapper" style={{ zIndex: 1 }}>
        <img
          src={PREDIOS_HERO_IMAGE_URL}
          alt="Predios agropecuarios del estado Barinas"
          className="predios-hero-img"
        />
        <div className="predios-img-overlay" />
      </div>

      {/* Contenido principal */}
      <div
        className="predios-hero-content"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "64px 80px",
          maxWidth: "640px",
        }}
      >
        <div
          className="predios-hero-pill"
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
            Módulo de Gestión Territorial — MPPAT
          </span>
        </div>

        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(30px, 4.4vw, 42px)",
            fontWeight: 700,
            lineHeight: 1.15,
            margin: "0 0 18px",
            letterSpacing: "-0.02em",
          }}
        >
          Registro y Caracterización
          <br />
          <span style={{ color: "#86efac" }}>de Predios Agropecuarios</span>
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
          Sistema oficial administrado por{" "}
          <strong style={{ color: "#fff", fontWeight: 600 }}>MPPAT</strong> para
          el registro integral de predios del estado Barinas, junto con el
          control detallado de su respectiva información productiva pecuaria y
          vegetal.
        </p>

        <div
          className="predios-hero-buttons"
          style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}
        >
          <button
            type="button"
            className="hero-btn-primary"
            onClick={() =>
              document
                .getElementById("productor-info")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Soy Productor
          </button>
          <button
            type="button"
            className="hero-btn-secondary"
            onClick={() =>
              document
                .getElementById("como-funciona")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            ¿Cómo funciona?
          </button>
        </div>
      </div>

      {/* Badge flotante de municipios */}
      <div
        className="predios-hero-badge"
        style={{
          position: "absolute",
          right: "40px",
          bottom: "30px",
          zIndex: 3,
          background: "rgba(8, 46, 30, 0.72)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(134, 239, 172, 0.25)",
          borderRadius: "12px",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "20px", fontWeight: 700, color: "#fff" }}>
            12
          </div>
          <div style={{ fontSize: "11px", color: "rgba(255, 255, 255, 0.7)" }}>
            Municipios
          </div>
        </div>
        <div
          style={{
            width: "1px",
            height: "32px",
            background: "rgba(255, 255, 255, 0.22)",
          }}
        />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "20px", fontWeight: 700, color: "#86efac" }}>
            100%
          </div>
          <div style={{ fontSize: "11px", color: "rgba(255, 255, 255, 0.7)" }}>
            Verificado
          </div>
        </div>
      </div>

      {/* Estilos responsivos y botones */}
      <style>{`
        .predios-media-wrapper {
          position: absolute;
          right: 0;
          top: 0;
          width: 54%;
          height: 100%;
          clip-path: polygon(10% 0%, 100% 0%, 100% 100%, 0% 100%);
        }
        .predios-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.62;
          display: block;
        }
        .predios-img-overlay {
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
          border: none;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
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
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .hero-btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.14);
          border-color: #ffffff;
          transform: translateY(-2px);
        }

        @media (max-width: 992px) {
          .predios-hero-content {
            padding: 52px 32px !important;
            max-width: 100% !important;
          }
          .predios-media-wrapper {
            width: 100%;
            clip-path: none;
          }
          .predios-hero-img {
            opacity: 0.26;
          }
          .predios-img-overlay {
            background: linear-gradient(
              180deg,
              rgba(8, 46, 30, 0.72) 0%,
              rgba(19, 100, 66, 0.88) 100%
            );
          }
          .predios-hero-badge {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .predios-hero-container {
            min-height: 460px !important;
            text-align: center;
          }
          .predios-hero-content {
            padding: 44px 20px !important;
            width: 100%;
          }
          .predios-hero-pill {
            margin-left: auto;
            margin-right: auto;
          }
          .predios-hero-content p {
            margin-left: auto;
            margin-right: auto;
          }
          .predios-hero-buttons {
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
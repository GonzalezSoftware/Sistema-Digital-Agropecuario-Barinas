import React, { useState, useEffect, useRef, useCallback } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function PortalInformativo() {
  const API_URL = "https://18.226.187.183.nip.io/api/";

  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [noticiaSeleccionada, setNoticiaSeleccionada] = useState(null);
  const [pausado, setPausado] = useState(false);
  const [tarjetasVisibles, setTarjetasVisibles] = useState(3);
  const [paginaActiva, setPaginaActiva] = useState(0);

  const carruselRef = useRef(null);
  const tarjetaRefs = useRef([]);
  const scrollAnimRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}noticias/`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setNoticias(data);
        }
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error al cargar las noticias para el portal:", error);
        setCargando(false);
      });
  }, []);

  // Calcula cuántas tarjetas caben realmente en el ancho visible del carrusel
  const recalcularVisibles = useCallback(() => {
    const el = carruselRef.current;
    const primeraTarjeta = tarjetaRefs.current[0];
    if (!el || !primeraTarjeta) return;

    const anchoTarjeta = primeraTarjeta.offsetWidth || 320;
    const gap = window.innerWidth <= 768 ? 14 : 20;
    const calculadas = Math.max(
      1,
      Math.round((el.clientWidth + gap) / (anchoTarjeta + gap))
    );

    setTarjetasVisibles(Math.min(calculadas, Math.max(1, noticias.length)));
  }, [noticias.length]);

  useEffect(() => {
    if (cargando || noticias.length === 0) return;

    recalcularVisibles();
    const el = carruselRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", recalcularVisibles);
      return () => window.removeEventListener("resize", recalcularVisibles);
    }

    const observer = new ResizeObserver(recalcularVisibles);
    observer.observe(el);
    return () => observer.disconnect();
  }, [cargando, noticias.length, recalcularVisibles]);

  const totalPaginas =
    noticias.length <= tarjetasVisibles
      ? 1
      : noticias.length - tarjetasVisibles + 1;

  // Permitir cerrar el modal con la tecla Escape
  useEffect(() => {
    if (!noticiaSeleccionada) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setNoticiaSeleccionada(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [noticiaSeleccionada]);

  // Limpiar animación si el componente se desmonta
  useEffect(() => {
    return () => {
      if (scrollAnimRef.current) {
        cancelAnimationFrame(scrollAnimRef.current);
      }
    };
  }, []);

  // Sincroniza el punto activo con la ventana visible actual
  const actualizarPuntoActivo = useCallback(() => {
    const el = carruselRef.current;
    const tarjetas = tarjetaRefs.current.slice(0, totalPaginas).filter(Boolean);
    if (!el || tarjetas.length === 0) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 8) {
      setPaginaActiva(tarjetas.length - 1);
      return;
    }

    let indiceMasCercano = 0;
    let menorDistancia = Infinity;

    tarjetas.forEach((tarjeta, idx) => {
      const distancia = Math.abs(tarjeta.offsetLeft - el.scrollLeft);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        indiceMasCercano = idx;
      }
    });

    setPaginaActiva(indiceMasCercano);
  }, [totalPaginas]);

  // Animación suave con easeInOutCubic
  const animarScroll = useCallback(
    (el, destino, duracion = 750) => {
      if (scrollAnimRef.current) {
        cancelAnimationFrame(scrollAnimRef.current);
      }

      const inicio = el.scrollLeft;
      const cambio = destino - inicio;
      if (Math.abs(cambio) < 1) return;

      const startTime = performance.now();
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const paso = (now) => {
        const elapsed = now - startTime;
        const progreso = Math.min(elapsed / duracion, 1);
        el.scrollLeft = inicio + cambio * easeInOutCubic(progreso);

        if (progreso < 1) {
          scrollAnimRef.current = requestAnimationFrame(paso);
        } else {
          scrollAnimRef.current = null;
          actualizarPuntoActivo();
        }
      };

      scrollAnimRef.current = requestAnimationFrame(paso);
    },
    [actualizarPuntoActivo]
  );

  // Ir directamente a la ventana/posición de un punto
  const irAPagina = useCallback(
    (indice) => {
      const el = carruselRef.current;
      const tarjeta = tarjetaRefs.current[indice];
      if (!el || !tarjeta) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      const destino = Math.min(tarjeta.offsetLeft, Math.max(0, maxScroll));
      setPaginaActiva(indice);
      animarScroll(el, destino, 750);
    },
    [animarScroll]
  );

  // Avanza o retrocede por ventana; al llegar al final regresa al inicio
  const scrollCarrusel = useCallback(
    (direccion) => {
      const el = carruselRef.current;
      if (!el) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      if (direccion === "right") {
        if (el.scrollLeft >= maxScroll - 12 || paginaActiva >= totalPaginas - 1) {
          setPaginaActiva(0);
          animarScroll(el, 0, 900);
        } else {
          irAPagina(paginaActiva + 1);
        }
      } else {
        if (el.scrollLeft <= 8 || paginaActiva <= 0) {
          setPaginaActiva(totalPaginas - 1);
          animarScroll(el, maxScroll, 900);
        } else {
          irAPagina(paginaActiva - 1);
        }
      }
    },
    [animarScroll, irAPagina, paginaActiva, totalPaginas]
  );

  // Giro automático mientras no esté pausado ni el modal abierto
  useEffect(() => {
    if (cargando || totalPaginas <= 1 || pausado || noticiaSeleccionada) {
      return;
    }

    const timer = setInterval(() => {
      scrollCarrusel("right");
    }, 4200);

    return () => clearInterval(timer);
  }, [cargando, totalPaginas, pausado, noticiaSeleccionada, scrollCarrusel]);

  const formatearFechaCorta = (fecha) => {
    if (!fecha) return "";
    const d = new Date(fecha);
    return isNaN(d.getTime())
      ? fecha
      : d.toLocaleDateString("es-VE", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
  };

  const formatearFechaCompleta = (fecha) => {
    if (!fecha) return "";
    const d = new Date(fecha);
    return isNaN(d.getTime()) ? fecha : d.toLocaleString("es-VE");
  };

  return (
    <>
      <section
        id="portal-informativo"
        style={{
          padding: "68px 16px",
          background: "linear-gradient(180deg, #f8faf9 0%, #f1f6f3 100%)",
          boxSizing: "border-box",
          width: "100%",
          overflowX: "hidden",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            position: "relative",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {/* Encabezado de sección */}
          <div style={{ textAlign: "center", marginBottom: "38px" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#136442",
                backgroundColor: "#dcfce7",
                padding: "5px 12px",
                borderRadius: "999px",
                marginBottom: "10px",
              }}
            >
              Actualidad y Gestión
            </span>
            <h2
              style={{
                color: "#1b4332",
                fontSize: "clamp(24px, 4vw, 34px)",
                margin: "0 auto",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Noticias del Sector Agropecuario
            </h2>
            {!cargando && noticias.length > 0 && (
              <p
                style={{
                  color: "#64748b",
                  fontSize: "13.5px",
                  margin: "8px 0 0",
                }}
              >
                {noticias.length}{" "}
                {noticias.length === 1
                  ? "publicación disponible"
                  : "publicaciones disponibles"}{" "}
                · Haz clic en una tarjeta para leer la nota completa
              </p>
            )}
          </div>

          <div
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            onTouchStart={() => setPausado(true)}
            onTouchEnd={() => setPausado(false)}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          >
            {/* BOTÓN IZQUIERDA */}
            {!cargando && totalPaginas > 1 && (
              <button
                type="button"
                className="carrusel-btn carrusel-btn-left"
                onClick={() => scrollCarrusel("left")}
                aria-label="Noticias anteriores"
              >
                &#8249;
              </button>
            )}

            {/* CONTENEDOR DE NOTICIAS */}
            <div
              ref={carruselRef}
              onScroll={actualizarPuntoActivo}
              className="carrusel-noticias-container"
              style={{
                display: "flex",
                gap: "20px",
                overflowX: "auto",
                padding: "16px 8px 22px",
                width: "100%",
                maxWidth: "1024px",
                margin: "0 auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                boxSizing: "border-box",
              }}
            >
              {cargando ? (
                [1, 2, 3].map((n) => (
                  <div key={n} className="skeleton-card">
                    <div className="skeleton-img" />
                    <div className="skeleton-body">
                      <div className="skeleton-line short" />
                      <div className="skeleton-line title" />
                      <div className="skeleton-line" />
                      <div className="skeleton-line medium" />
                    </div>
                  </div>
                ))
              ) : noticias.length === 0 ? (
                <div
                  style={{
                    width: "100%",
                    background: "#fff",
                    border: "1px dashed #cbd5e1",
                    borderRadius: "16px",
                    padding: "40px 24px",
                    textAlign: "center",
                    color: "#64748b",
                    fontSize: "14px",
                  }}
                >
                  No hay noticias disponibles en este momento.
                </div>
              ) : (
                noticias.map((item, idx) => (
                  <article
                    key={item.id}
                    ref={(el) => {
                      tarjetaRefs.current[idx] = el;
                    }}
                    className="tarjeta-noticia"
                    onClick={() => setNoticiaSeleccionada(item)}
                    style={{
                      minWidth: "290px",
                      maxWidth: "320px",
                      width: "100%",
                      background: "#ffffff",
                      borderRadius: "16px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 8px 22px rgba(15, 23, 42, 0.05)",
                      display: "flex",
                      flexDirection: "column",
                      overflow: "hidden",
                      cursor: "pointer",
                      flexShrink: 0,
                      boxSizing: "border-box",
                    }}
                  >
                    {/* Imagen con insignia de fecha */}
                    <div
                      style={{
                        position: "relative",
                        height: "176px",
                        width: "100%",
                        background: "#0f172a",
                        overflow: "hidden",
                      }}
                    >
                      {item.imagen ? (
                        <img
                          src={item.imagen}
                          alt={item.titulo}
                          className="tarjeta-noticia-img"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            height: "100%",
                            width: "100%",
                            background:
                              "linear-gradient(135deg, #136442 0%, #1e7e54 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "rgba(255,255,255,0.8)",
                            fontSize: "12px",
                            fontWeight: 500,
                          }}
                        >
                          Sin imagen disponible
                        </div>
                      )}

                      <span
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          background: "rgba(15, 23, 42, 0.78)",
                          backdropFilter: "blur(4px)",
                          color: "#ecfdf5",
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "4px 10px",
                          borderRadius: "999px",
                        }}
                      >
                        {formatearFechaCorta(item.fecha)}
                      </span>
                    </div>

                    {/* Contenido de la tarjeta */}
                    <div
                      style={{
                        padding: "18px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        flex: 1,
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "15.5px",
                            color: "#0f172a",
                            margin: 0,
                            fontWeight: 700,
                            lineHeight: 1.38,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {item.titulo}
                        </h3>
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#64748b",
                            margin: "8px 0 0",
                            lineHeight: 1.55,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {item.descripcion}
                        </p>
                      </div>

                      <div
                        style={{
                          borderTop: "1px solid #f1f5f9",
                          paddingTop: "12px",
                          marginTop: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11.5px",
                            color: "#136442",
                            fontWeight: 600,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.autor || "Redacción"}
                        </span>
                        <span
                          className="leer-mas-link"
                          style={{
                            fontSize: "12px",
                            color: "#136442",
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                          }}
                        >
                          Leer más →
                        </span>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* BOTÓN DERECHA */}
            {!cargando && totalPaginas > 1 && (
              <button
                type="button"
                className="carrusel-btn carrusel-btn-right"
                onClick={() => scrollCarrusel("right")}
                aria-label="Noticias siguientes"
              >
                &#8250;
              </button>
            )}
          </div>

          {/* INDICADORES DE PUNTOS POR VENTANA VISIBLE */}
          {!cargando && totalPaginas > 1 && (
            <div
              className="carrusel-dots"
              role="tablist"
              aria-label="Indicador de páginas de noticias"
              onMouseEnter={() => setPausado(true)}
              onMouseLeave={() => setPausado(false)}
            >
              {Array.from({ length: totalPaginas }, (_, idx) => {
                const activo = idx === paginaActiva;
                const rangoFin = Math.min(noticias.length, idx + tarjetasVisibles);
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    aria-label={`Ver noticias ${idx + 1} a ${rangoFin}`}
                    onClick={() => irAPagina(idx)}
                    className={`carrusel-dot ${activo ? "is-active" : ""}`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* --- MODAL PARA VER NOTICIA COMPLETA --- */}
      {noticiaSeleccionada && (
        <div
          onClick={() => setNoticiaSeleccionada(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1100,
            padding: "16px",
            boxSizing: "border-box",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              width: "100%",
              maxWidth: "680px",
              maxHeight: "86vh",
              borderRadius: "18px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.3)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              position: "relative",
              boxSizing: "border-box",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <button
              type="button"
              onClick={() => setNoticiaSeleccionada(null)}
              aria-label="Cerrar noticia"
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                background: "rgba(15, 23, 42, 0.72)",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              <XMarkIcon style={{ width: "20px", height: "20px" }} />
            </button>

            <div
              style={{
                overflowY: "auto",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                boxSizing: "border-box",
              }}
            >
              {noticiaSeleccionada.imagen && (
                <div
                  style={{
                    width: "100%",
                    maxHeight: "270px",
                    background: "#0f172a",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={noticiaSeleccionada.imagen}
                    alt={noticiaSeleccionada.titulo}
                    style={{
                      width: "100%",
                      height: "270px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              )}

              <div>
                <span
                  style={{
                    fontSize: "11.5px",
                    color: "#136442",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Publicado el {formatearFechaCompleta(noticiaSeleccionada.fecha)}
                </span>
                <h2
                  style={{
                    fontSize: "clamp(18px, 4vw, 23px)",
                    color: "#0f172a",
                    margin: 0,
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {noticiaSeleccionada.titulo}
                </h2>
              </div>

              <div
                style={{
                  fontSize: "14.5px",
                  color: "#334155",
                  lineHeight: 1.75,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {noticiaSeleccionada.descripcion}
              </div>

              <div
                style={{
                  borderTop: "1px solid #e2e8f0",
                  paddingTop: "14px",
                  marginTop: "4px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    color: "#136442",
                    fontWeight: 600,
                  }}
                >
                  Autor: {noticiaSeleccionada.autor || "Redacción"}
                </span>
                <button
                  type="button"
                  onClick={() => setNoticiaSeleccionada(null)}
                  style={{
                    background: "#136442",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px 18px",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .carrusel-noticias-container::-webkit-scrollbar {
          display: none;
        }
        .carrusel-btn {
          position: absolute;
          z-index: 10;
          background: #136442;
          color: #fff;
          border: none;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(19, 100, 66, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .carrusel-btn-left {
          left: -8px;
        }
        .carrusel-btn-right {
          right: -8px;
        }
        .carrusel-btn:hover {
          background: #0d4a2f;
          transform: scale(1.06);
        }
        .carrusel-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 10px;
        }
        .carrusel-dot {
          width: 10px;
          height: 10px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background-color: #cbd5e1;
          cursor: pointer;
          transition: width 0.28s ease, background-color 0.28s ease, transform 0.2s ease;
        }
        .carrusel-dot:hover {
          background-color: #86efac;
          transform: scale(1.15);
        }
        .carrusel-dot.is-active {
          width: 26px;
          background-color: #16a34a;
        }
        .tarjeta-noticia {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .tarjeta-noticia:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.11) !important;
          border-color: #bbf7d0 !important;
        }
        .tarjeta-noticia-img {
          transition: transform 0.35s ease;
        }
        .tarjeta-noticia:hover .tarjeta-noticia-img {
          transform: scale(1.04);
        }
        .tarjeta-noticia:hover .leer-mas-link {
          color: #0d4a2f;
        }

        .skeleton-card {
          min-width: 290px;
          max-width: 320px;
          width: 100%;
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          flex-shrink: 0;
        }
        .skeleton-img {
          height: 176px;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }
        .skeleton-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .skeleton-line {
          height: 12px;
          border-radius: 6px;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }
        .skeleton-line.short { width: 35%; height: 10px; }
        .skeleton-line.title { width: 85%; height: 16px; }
        .skeleton-line.medium { width: 65%; }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @media (max-width: 768px) {
          .carrusel-btn {
            display: none !important;
          }
          .carrusel-noticias-container {
            padding: 10px 4px 16px !important;
            gap: 14px !important;
          }
          .tarjeta-noticia,
          .skeleton-card {
            min-width: 268px !important;
            max-width: 285px !important;
          }
        }
      `}</style>
    </>
  );
}
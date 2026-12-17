import React, { useState, useEffect } from "react";

// Componente Spinner integrado con el color corporativo
export const Spinner = ({ color = "#136442" }) => {
    const spinnerRef = (el) => {
        if (el) {
            el.animate(
                [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
                { duration: 1000, iterations: Infinity }
            );
        }
    };

    return (
        <svg
            ref={spinnerRef}
            width="30" height="30" viewBox="0 0 24 24" fill="none"
            stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        >
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
    );
};

export function AdminCredencialesNoticias({
    KeyIcon,
    UserIcon,
    LockClosedIcon
}) {
    const [usuarioInput, setUsuarioInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [correoInput, setCorreoInput] = useState("");

    const [credencialesBD, setCredencialesBD] = useState({ usuario: "", correo: "", activo: false });

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [mensajeFeedback, setMensajeFeedback] = useState(null);
    const [editando, setEditando] = useState(false);
    const [verClave, setVerClave] = useState(false);

    // Estados de validación de contraseña en tiempo real
    const [valLength, setValLength] = useState(false);
    const [valLetter, setValLetter] = useState(false);
    const [valUpper, setValUpper] = useState(false);
    const [valNumber, setValNumber] = useState(false);
    const [valSymbol, setValSymbol] = useState(false);

    const API_URL = "https://18.226.187.183.nip.io/api/";

    // 1. CARGAR DATOS DESDE LA BASE DE DATOS AL MONTAR EL COMPONENTE
    useEffect(() => {
        const obtenerCredenciales = async () => {
            try {
                const response = await fetch(`${API_URL}credenciales-noticias/`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.activo) {
                        setCredencialesBD(data);
                        setUsuarioInput(data.usuario);
                        setCorreoInput(data.correo || "");
                        setEditando(false);
                    } else {
                        setEditando(true);
                    }
                }
            } catch (error) {
                console.error("Error al obtener las credenciales:", error);
            } finally {
                setCargando(false);
            }
        };

        obtenerCredenciales();
    }, []);

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setPasswordInput(val);
        setMensajeFeedback(null);

        // Validaciones estrictas
        setValLength(val.length >= 6 && val.length <= 25);
        setValLetter(/[a-zA-Z]/.test(val));
        setValUpper(/[A-Z]/.test(val));
        setValNumber(/[0-9]/.test(val));
        setValSymbol(/[!@#$%^&*(),.?":{}|<>]/.test(val));
    };

    const contraseñaValida = valLength && valLetter && valUpper && valNumber && valSymbol;

    // 2. GUARDAR / ACTUALIZAR EN LA BASE DE DATOS
    const guardarCredenciales = async (e) => {
        e.preventDefault();
        setGuardando(true);
        setMensajeFeedback(null);

        if (!contraseñaValida) {
            setMensajeFeedback({ tipo: "error", texto: "La contraseña no cumple con todos los requisitos de seguridad establecidos." });
            setGuardando(false);
            return;
        }

        try {
            const response = await fetch(`${API_URL}credenciales-noticias/`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": sessionStorage.getItem("csrftoken") || ""
                },
                body: JSON.stringify({
                    usuario: usuarioInput,
                    password: passwordInput,
                    correo: correoInput.trim()
                })
            });

            const data = await response.json();

            if (response.ok) {
                setCredencialesBD({ usuario: usuarioInput, correo: correoInput.trim(), activo: true });
                setMensajeFeedback({ tipo: "exito", texto: data.mensaje || "¡Credenciales actualizadas correctamente!" });
                setPasswordInput("");
                setEditando(false);
            } else {
                setMensajeFeedback({ tipo: "error", texto: data.error || "Error al guardar en el servidor." });
            }
        } catch (error) {
            console.error("Error de red:", error);
            setMensajeFeedback({ tipo: "error", texto: "Error de conexión con el servidor." });
        } finally {
            setGuardando(false);
        }
    };

    if (cargando) {
        return (
            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "60px",
                gap: "12px",
                color: "#136442",
                fontSize: "13px",
                fontWeight: "500",
                fontFamily: "'Poppins', sans-serif"
            }}>
                <Spinner color="#136442" />
                <span>Cargando datos de autenticación...</span>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "800px", width: "100%", margin: "0 auto", paddingBottom: "40px", boxSizing: "border-box", fontFamily: "'Poppins', sans-serif" }}>
            <div style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                border: "1px solid #d1fae5",
                boxShadow: "0 4px 6px -1px rgba(19, 100, 66, 0.08)",
                overflow: "hidden",
                width: "100%",
                boxSizing: "border-box"
            }}>
                {/* Cabecera corporativa */}
                <div style={{
                    padding: "18px 20px",
                    borderBottom: "1px solid #d1fae5",
                    backgroundColor: "#f0fdf4",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    boxSizing: "border-box"
                }}>
                    <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#136442", margin: 0, wordBreak: "break-word" }}>
                        Datos de Autenticación (Empleado de Noticias)
                    </h3>

                    {credencialesBD.activo && !editando && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditando(true);
                                setMensajeFeedback(null);
                            }}
                            style={{
                                backgroundColor: "#d1fae5",
                                color: "#136442",
                                border: "1px solid #136442",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: "600",
                                fontFamily: "Poppins, sans-serif",
                                whiteSpace: "nowrap"
                            }}
                        >
                             Editar Credenciales
                        </button>
                    )}
                </div>

                {/* VISTA 1: Tarjeta de Resumen */}
                {credencialesBD.activo && !editando ? (
                    <div style={{ padding: "20px", boxSizing: "border-box" }}>
                        {mensajeFeedback && (
                            <div style={{
                                padding: "12px 16px",
                                borderRadius: "8px",
                                marginBottom: "20px",
                                fontSize: "13px",
                                fontWeight: "500",
                                backgroundColor: "#f0fdf4",
                                color: "#166534",
                                border: "1px solid #bbf7d0",
                                boxSizing: "border-box"
                            }}>
                                {mensajeFeedback.texto}
                            </div>
                        )}

                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            backgroundColor: "#f8fafc",
                            padding: "18px",
                            borderRadius: "8px",
                            border: "1px solid #e2e8f0",
                            boxSizing: "border-box",
                            width: "100%"
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                                {UserIcon && <UserIcon style={{ width: "18px", height: "18px", color: "#136442", flexShrink: 0 }} />}
                                <span style={{ fontSize: "13px", color: "#475569", fontWeight: "600" }}>Usuario registrado:</span>
                                <span style={{ fontSize: "14px", color: "#136442", fontWeight: "700", wordBreak: "break-all" }}>{credencialesBD.usuario}</span>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                                <span style={{ fontSize: "13px", color: "#475569", fontWeight: "600" }}>✉️ Correo institucional:</span>
                                <span style={{ fontSize: "14px", color: "#136442", fontWeight: "700", wordBreak: "break-all" }}>{credencialesBD.correo}</span>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                                {LockClosedIcon && <LockClosedIcon style={{ width: "18px", height: "18px", color: "#136442", flexShrink: 0 }} />}
                                <span style={{ fontSize: "13px", color: "#475569", fontWeight: "600" }}>Contraseña:</span>
                                <span style={{ fontSize: "14px", color: "#1e293b", letterSpacing: "2px" }}>•••••••• (Protegida)</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* VISTA 2: Formulario */
                    <form onSubmit={guardarCredenciales} style={{ padding: "20px", boxSizing: "border-box", width: "100%" }}>
                        {mensajeFeedback && (
                            <div style={{
                                padding: "12px 16px",
                                borderRadius: "8px",
                                marginBottom: "20px",
                                fontSize: "13px",
                                fontWeight: "500",
                                backgroundColor: mensajeFeedback.tipo === "exito" ? "#f0fdf4" : "#fee2e2",
                                color: mensajeFeedback.tipo === "exito" ? "#166534" : "#991b1b",
                                border: `1px solid ${mensajeFeedback.tipo === "exito" ? "#bbf7d0" : "#fecaca"}`,
                                boxSizing: "border-box"
                            }}>
                                {mensajeFeedback.texto}
                            </div>
                        )}

                        <div style={{ marginBottom: "18px", width: "100%", boxSizing: "border-box" }}>
                            <label style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#136442", marginBottom: "6px" }}>
                                Usuario
                            </label>
                            <div style={{ position: "relative", width: "100%", boxSizing: "border-box" }}>
                                {UserIcon && (
                                    <span style={{ position: "absolute", top: "11px", left: "12px", color: "#136442", flexShrink: 0 }}>
                                        <UserIcon style={{ width: "18px", height: "18px" }} />
                                    </span>
                                )}
                                <input
                                    type="text"
                                    required
                                    value={usuarioInput}
                                    onChange={(e) => setUsuarioInput(e.target.value)}
                                    placeholder="Ingresa el usuario de acceso"
                                    style={{
                                        width: "100%",
                                        padding: "10px 12px 10px 38px",
                                        borderRadius: "8px",
                                        border: "1px solid #cbd5e1",
                                        fontSize: "14px",
                                        boxSizing: "border-box",
                                        outline: "none",
                                        backgroundColor: "#ffffff",
                                        color: "#1e293b",
                                        fontFamily: "'Poppins', sans-serif"
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = "#136442"}
                                    onBlur={(e) => e.target.style.borderColor = "#cbd5e1"}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: "18px", width: "100%", boxSizing: "border-box" }}>
                            <label style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#136442", marginBottom: "6px" }}>
                                Correo Electrónico Institucional (para 2FA)
                            </label>
                            <input
                                type="email"
                                required
                                value={correoInput}
                                onChange={(e) => setCorreoInput(e.target.value)}
                                placeholder="empleado.noticias@mppat.gob.ve"
                                style={{
                                    width: "100%",
                                    padding: "10px 12px",
                                    borderRadius: "8px",
                                    border: "1px solid #cbd5e1",
                                    fontSize: "14px",
                                    boxSizing: "border-box",
                                    outline: "none",
                                    backgroundColor: "#ffffff",
                                    color: "#1e293b",
                                    fontFamily: "'Poppins', sans-serif"
                                }}
                                onFocus={(e) => e.target.style.borderColor = "#136442"}
                                onBlur={(e) => e.target.style.borderColor = "#cbd5e1"}
                            />
                        </div>

                        <div style={{ marginBottom: "20px", width: "100%", boxSizing: "border-box" }}>
                            <label style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#136442", marginBottom: "6px" }}>
                                Contraseña
                            </label>
                            <div style={{ position: "relative", width: "100%", boxSizing: "border-box" }}>
                                {LockClosedIcon && (
                                    <span style={{ position: "absolute", top: "11px", left: "12px", color: "#136442", flexShrink: 0 }}>
                                        <LockClosedIcon style={{ width: "18px", height: "18px" }} />
                                    </span>
                                )}
                                <input
                                    type={verClave ? "text" : "password"}
                                    required
                                    value={passwordInput}
                                    onChange={handlePasswordChange}
                                    placeholder="••••••••"
                                    style={{
                                        width: "100%",
                                        padding: "10px 42px 10px 38px",
                                        borderRadius: "8px",
                                        border: "1px solid #cbd5e1",
                                        fontSize: "14px",
                                        boxSizing: "border-box",
                                        outline: "none",
                                        backgroundColor: "#ffffff",
                                        color: "#1e293b",
                                        fontFamily: "'Poppins', sans-serif"
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = "#136442"}
                                    onBlur={(e) => e.target.style.borderColor = "#cbd5e1"}
                                />
                                <button
                                    type="button"
                                    onClick={() => setVerClave(!verClave)}
                                    style={{
                                        position: "absolute", right: "12px", top: "50%",
                                        transform: "translateY(-50%)", background: "none",
                                        border: "none", cursor: "pointer", padding: "4px",
                                        color: "#888", display: "flex", alignItems: "center", justifyContent: "center"
                                    }}
                                    title={verClave ? "Ocultar contraseña" : "Ver contraseña"}
                                >
                                    {verClave ? (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    ) : (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                            <line x1="1" y1="1" x2="23" y2="23"></line>
                                        </svg>
                                    )}
                                </button>
                            </div>

                            {/* Requisitos visuales en tiempo real */}
                            <div style={{ background: "#f8fafc", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "11.5px", marginTop: "8px" }}>
                                <span style={{ fontWeight: 600, color: "#475569", display: "block", marginBottom: "4px" }}>Requisitos de seguridad:</span>
                                <div style={{ color: valLength ? "#059669" : "#dc2626", marginBottom: "2px" }}>
                                    {valLength ? "✔" : "❌"} De 6 a 25 caracteres
                                </div>
                                <div style={{ color: valLetter ? "#059669" : "#dc2626", marginBottom: "2px" }}>
                                    {valLetter ? "✔" : "❌"} Al menos una letra
                                </div>
                                <div style={{ color: valUpper ? "#059669" : "#dc2626", marginBottom: "2px" }}>
                                    {valUpper ? "✔" : "❌"} Al menos una letra mayúscula
                                </div>
                                <div style={{ color: valNumber ? "#059669" : "#dc2626", marginBottom: "2px" }}>
                                    {valNumber ? "✔" : "❌"} Al menos un número
                                </div>
                                <div style={{ color: valSymbol ? "#059669" : "#dc2626" }}>
                                    {valSymbol ? "✔" : "❌"} Al menos un carácter especial (!@#$%^&*)
                                </div>
                            </div>
                        </div>

                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", flexWrap: "wrap", width: "100%", boxSizing: "border-box" }}>
                            {credencialesBD.activo && (
                                <button
                                    type="button"
                                    onClick={() => setEditando(false)}
                                    style={{
                                        padding: "10px 16px",
                                        backgroundColor: "#f1f5f9",
                                        color: "#475569",
                                        border: "none",
                                        borderRadius: "8px",
                                        fontWeight: "600",
                                        cursor: "pointer",
                                        fontSize: "13px",
                                        fontFamily: "'Poppins', sans-serif"
                                    }}
                                >
                                    Cancelar
                                </button>
                            )}
                            <button
                                type="submit"
                                disabled={guardando || !contraseñaValida}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#136442",
                                    color: "#ffffff",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontWeight: "600",
                                    cursor: (guardando || !contraseñaValida) ? "not-allowed" : "pointer",
                                    fontSize: "13px",
                                    opacity: (guardando || !contraseñaValida) ? 0.6 : 1,
                                    transition: "background-color 0.2s",
                                    fontFamily: "'Poppins', sans-serif"
                                }}
                            >
                                {guardando ? "Guardando..." : "Guardar Credenciales"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
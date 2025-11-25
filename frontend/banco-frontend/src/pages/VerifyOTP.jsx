import { useState } from "react";
import { API } from "../config";
import { useNavigate } from "react-router-dom";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  // Recuperamos el email guardado después del login
  const email = localStorage.getItem("pendingEmail");
  const username = localStorage.getItem("pendingUser");

  if (!email) {
    return (
      <div style={styles.container}>
        <h2>Error</h2>
        <p>No hay un OTP pendiente. Primero inicia sesión.</p>
      </div>
    );
  }

  async function handleVerify(e) {
    e.preventDefault();

    setMsg("Verificando...");

    const res = await fetch(`${API}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        otp: parseInt(otp, 10)
      })
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg("❌ " + (data.detail || "OTP incorrecto"));
      return;
    }

    // OTP correcto → guardamos usuario logueado
    localStorage.setItem("loggedUser", username);

    // limpiamos datos temporales
    localStorage.removeItem("pendingEmail");
    localStorage.removeItem("pendingUser");

    setMsg("✔ OTP correcto. Accediendo...");

    setTimeout(() => navigate("/dashboard"), 1000);
  }

  return (
    <div style={styles.container}>
      <h2>Verificar Código OTP</h2>
      <p>Se envió un código al correo:</p>
      <strong>{email}</strong>

      <form style={styles.form} onSubmit={handleVerify}>
        <input
          style={styles.input}
          placeholder="Código OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button style={styles.btn}>Verificar</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "20px"
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  btn: {
    padding: "10px",
    background: "#3182ce",
    color: "white",
    fontSize: "1rem",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

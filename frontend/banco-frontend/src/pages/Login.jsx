import { useState } from "react";
import { API } from "../config";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    setMsg("Procesando...");

    // --- 1) LOGIN NORMAL ---
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg("❌ " + (data.detail || "Login incorrecto"));
      return;
    }

    // --- 2) Pedimos email para OTP ---
    const email = prompt("Introduce el email donde llegará el código OTP:");

    if (!email) {
      setMsg("Debes ingresar un email");
      return;
    }

    // --- 3) Enviar OTP ---
    const otpRes = await fetch(`${API}/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const otpData = await otpRes.json();

    if (!otpRes.ok) {
      setMsg("❌ Error enviando OTP: " + (otpData.detail || ""));
      return;
    }

    // Guardamos email para siguiente pantalla
    localStorage.setItem("pendingEmail", email);
    localStorage.setItem("pendingUser", username);

    setMsg("📧 OTP enviado. Revisa tu correo (o Mailtrap).");

    // Redirigir a verificación
    setTimeout(() => navigate("/verify"), 1000);
  }

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      <form style={styles.form} onSubmit={handleLogin}>
        <input
          style={styles.input}
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.btn}>Ingresar</button>
      </form>

      <p>{msg}</p>

      <p>
        ¿No tienes cuenta?{" "}
        <a href="/register" style={{ color: "#2b6cb0" }}>
          Regístrate aquí
        </a>
      </p>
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
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  btn: {
    padding: "10px",
    background: "#38a169",
    color: "white",
    fontSize: "1rem",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};


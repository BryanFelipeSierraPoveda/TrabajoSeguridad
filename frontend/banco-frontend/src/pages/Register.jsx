import { useState } from "react";
import { API } from "../config";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    // 👉 El backend SOLO recibe full_name y owner por query
    const url = `${API}/clients/create?full_name=${encodeURIComponent(
      username
    )}&owner=${encodeURIComponent(email)}`;

    const res = await fetch(url, {
      method: "POST"
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg("❌ " + JSON.stringify(data));
    } else {
      setMsg("✅ Usuario creado correctamente");
    }
  }

  return (
    <div style={styles.container}>
      <h2>Registro</h2>

      <form style={styles.form} onSubmit={handleRegister}>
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

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button style={styles.btn}>Registrarse</button>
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
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  btn: {
    padding: "10px",
    background: "#2b6cb0",
    color: "white",
    fontSize: "1rem",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

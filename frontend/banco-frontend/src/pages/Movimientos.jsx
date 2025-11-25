import { useEffect, useState } from "react";
import { API } from "../config";

function Movimientos() {
  const [movimientos, setMovimientos] = useState([]);

  useEffect(() => {
    async function cargar() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API}/movimientos`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        const data = await res.json();
        setMovimientos(data);
      } catch (err) {
        console.error("Error cargando movimientos:", err);
      }
    }

    cargar();
  }, []);

  return (
    <div>
      <h1>Movimientos</h1>
      <ul>
        {movimientos.map((m, idx) => (
          <li key={idx}>
            {m.tipo} – ${m.valor} – {m.fecha}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Movimientos;

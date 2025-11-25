import { useEffect, useState } from "react";
import { API } from "../config";

function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    async function cargar() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API}/productos`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        const data = await res.json();
        setProductos(data);
      } catch (err) {
        console.error("Error cargando productos:", err);
      }
    }

    cargar();
  }, []);

  return (
    <div>
      <h1>Productos del Cliente</h1>

      {productos.length === 0 ? (
        <p>No tienes productos creados.</p>
      ) : (
        <ul>
          {productos.map((p, idx) => (
            <li key={idx}>
              <b>{p.tipo}</b> – saldo: ${p.saldo}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Productos;

import { useEffect, useState } from "react";
import { API } from "../config";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = localStorage.getItem("loggedUser");

  const [products, setProducts] = useState([]);
  const [newProductName, setNewProductName] = useState("");

  const [amount, setAmount] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");

  const [msg, setMsg] = useState("");

  // Si no hay sesión → echar al login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      loadProducts();
    }
  }, []);

  // Cargar productos del backend
  async function loadProducts() {
    const res = await fetch(`${API}/bank/products/${user}`);
    if (!res.ok) {
      setMsg("Error cargando productos");
      return;
    }
    const data = await res.json();
    setProducts(data);
  }

  // Crear producto nuevo
  async function createProduct() {
    setMsg("Creando...");

    const res = await fetch(`${API}/bank/create-product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user,
        product_name: newProductName,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMsg("❌ " + data.detail);
      return;
    }

    setMsg("✔ Producto creado");
    setNewProductName("");
    loadProducts();
  }

  // Consignar
  async function deposit() {
    setMsg("Procesando consignación...");

    const res = await fetch(`${API}/bank/deposit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user,
        product_name: selectedProduct,
        amount: parseInt(amount),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg("❌ " + data.detail);
      return;
    }

    setMsg(`✔ Consignación realizada: $${amount}`);
    setAmount("");
    loadProducts();
  }

  // Retiro
  async function withdraw() {
    setMsg("Procesando retiro...");

    const res = await fetch(`${API}/bank/withdraw`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user,
        product_name: selectedProduct,
        amount: parseInt(amount),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg("❌ " + data.detail);
      return;
    }

    setMsg(`✔ Retiro realizado: $${amount}`);
    setAmount("");
    loadProducts();
  }

  // Logout
  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <div style={styles.container}>
      <h2>Bienvenido, {user}</h2>

      <button onClick={logout} style={styles.logoutBtn}>
        Cerrar sesión
      </button>

      <h3>Tus productos bancarios</h3>

      <ul style={styles.productList}>
        {products.map((p, i) => (
          <li key={i} style={styles.productItem}>
            <strong>{p.name}</strong>
            <br />
            Saldo: <b>${p.balance}</b>
          </li>
        ))}
      </ul>

      <h3>Crear nuevo producto</h3>
      <div style={styles.section}>
        <input
          style={styles.input}
          placeholder="Nombre del producto"
          value={newProductName}
          onChange={(e) => setNewProductName(e.target.value)}
        />
        <button style={styles.btn} onClick={createProduct}>
          Crear
        </button>
      </div>

      <h3>Consignar o Retirar</h3>
      <div style={styles.section}>
        <select
          style={styles.input}
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">Seleccione un producto</option>
          {products.map((p, i) => (
            <option key={i} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          style={styles.input}
          placeholder="Monto"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button style={styles.btn} onClick={deposit}>
          Consignar
        </button>

        <button style={styles.btnWithdraw} onClick={withdraw}>
          Retirar
        </button>
      </div>

      <p>{msg}</p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  productList: {
    listStyle: "none",
    padding: 0,
    marginBottom: "20px",
  },
  productItem: {
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    background: "#f8f8f8",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "25px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  btn: {
    padding: "10px",
    background: "#3182ce",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  btnWithdraw: {
    padding: "10px",
    background: "crimson",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  logoutBtn: {
    background: "#555",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "20px",
    cursor: "pointer",
  },
};

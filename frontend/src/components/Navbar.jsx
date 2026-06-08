// Barra de navegación principal con enlaces privados y cierre de sesión.
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="tech-navbar">
      <div className="container d-flex justify-content-between align-items-center">

        <div>
          <Link className="tech-brand me-4" to="/">
            TechStore
          </Link>

          <Link className="tech-nav-link" to="/productos">
            Productos
          </Link>

          <Link className="tech-nav-link" to="/clientes">
            Clientes
          </Link>

          <Link className="tech-nav-link" to="/ventas/nueva">
            Nueva Venta
          </Link>

          <Link className="tech-nav-link" to="/ventas">
            Historial
          </Link>

          <Link className="tech-nav-link" to="/reportes">
            Reportes
          </Link>
        </div>

        <div>
          <span className="text-light me-3">
            {usuario?.nombre}
          </span>

          <button
            className="btn btn-danger btn-sm"
            onClick={salir}
          >
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
}
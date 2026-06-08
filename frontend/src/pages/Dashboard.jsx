// Panel inicial con resumen de accesos rápidos.
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1 className="page-title">
        Dashboard TechStore
      </h1>

      <p className="text-muted mb-4">
        Gestiona todo tu negocio desde un solo lugar.
      </p>

      <div className="dashboard-grid">

        <Link className="dashboard-card" to="/productos">
          <h3>📦 Productos</h3>
          <p>Administrar inventario y stock.</p>
        </Link>

        <Link className="dashboard-card" to="/clientes">
          <h3>👥 Clientes</h3>
          <p>Gestionar clientes registrados.</p>
        </Link>

        <Link className="dashboard-card" to="/ventas/nueva">
          <h3>🛒 Nueva Venta</h3>
          <p>Registrar ventas rápidamente.</p>
        </Link>

        <Link className="dashboard-card" to="/ventas">
          <h3>📊 Historial</h3>
          <p>Consultar ventas anteriores.</p>
        </Link>

        <Link className="dashboard-card" to="/reportes">
          <h3>📈 Reportes</h3>
          <p>Analizar métricas del negocio.</p>
        </Link>

      </div>
    </div>
  );
}
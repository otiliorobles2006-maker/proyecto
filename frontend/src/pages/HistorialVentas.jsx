// Historial de ventas con filtros por fecha y detalle desplegable.
import { useEffect, useState } from "react";
import api from "../services/api";

export default function HistorialVentas() {
  const [ventas, setVentas] = useState([]);
  const [f, setF] = useState({ inicio: "", fin: "" });
  const [sel, setSel] = useState(null);

  const cargar = async () => {
    const { data } = await api.get(`/ventas?inicio=${f.inicio}&fin=${f.fin}`);
    setVentas(data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const totalVentas = ventas.reduce((s, v) => s + v.total, 0);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="page-title mb-1">Historial de Ventas</h2>
          <p className="text-muted mb-0">
            Consulta ventas realizadas, filtra por fecha y revisa el detalle.
          </p>
        </div>
      </div>

      <div className="card p-4 mb-4">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Fecha inicial</label>
            <input
              className="form-control"
              type="date"
              value={f.inicio}
              onChange={(e) => setF({ ...f, inicio: e.target.value })}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Fecha final</label>
            <input
              className="form-control"
              type="date"
              value={f.fin}
              onChange={(e) => setF({ ...f, fin: e.target.value })}
            />
          </div>

          <div className="col-md-4 d-flex align-items-end">
            <button className="btn btn-primary w-100" onClick={cargar}>
              Filtrar ventas
            </button>
          </div>
        </div>
      </div>

      <div className="card p-0 mb-4">
        <table className="table mb-0">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            {ventas.map((v) => (
              <tr
                key={v._id}
                onClick={() => setSel(v)}
                style={{ cursor: "pointer" }}
              >
                <td>{v.folio}</td>
                <td>{new Date(v.fecha).toLocaleDateString()}</td>
                <td>{v.cliente?.nombre}</td>
                <td>${Number(v.total).toFixed(2)}</td>
                <td>
                  <span className="badge bg-success">{v.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="3">
                <strong>Total</strong>
              </td>
              <td>
                <strong>${totalVentas.toFixed(2)}</strong>
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {sel && (
        <div className="detail-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0">Detalle de Venta - {sel.folio}</h4>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setSel(null)}
            >
              Cerrar
            </button>
          </div>

          <div className="row mb-3">
            <div className="col-md-3">
              <strong>Cliente:</strong>
              <p>{sel.cliente?.nombre}</p>
            </div>

            <div className="col-md-3">
              <strong>Vendedor:</strong>
              <p>{sel.vendedor?.nombre}</p>
            </div>

            <div className="col-md-3">
              <strong>Fecha:</strong>
              <p>{new Date(sel.fecha).toLocaleDateString()}</p>
            </div>

            <div className="col-md-3">
              <strong>Total:</strong>
              <p>${Number(sel.total).toFixed(2)}</p>
            </div>
          </div>

          <h5>Productos vendidos</h5>

          <table className="table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio unitario</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {sel.productos?.map((p, i) => (
                <tr key={i}>
                  <td>{p.nombre}</td>
                  <td>{p.cantidad}</td>
                  <td>${Number(p.precioUnitario).toFixed(2)}</td>
                  <td>${Number(p.subtotal).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
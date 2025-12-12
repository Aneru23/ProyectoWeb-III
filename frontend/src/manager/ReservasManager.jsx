import React, { useEffect, useState } from "react";
import {
  mostrarReservas,
  borrarReserva
} from "../services/reservaService"; // asegúrate del nombre real del archivo (reservasService o reservaService)

import { mostrarClientes } from "../services/clienteService";
import { mostrarServicios } from "../services/servicioService";
import { mostrarPaquetes } from "../services/paqueteService";

import "./estilos/reservasManager.css";

import ModalAgregarReserva from "./components/ModalAgregarReserva";
import ModalEditarReserva from "./components/ModalEditarReserva";

const ReservasManager = () => {
  const [lista, setLista] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [paquetes, setPaquetes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [reservaEditar, setReservaEditar] = useState(null);

  useEffect(() => {
    cargarTodo();
  }, []);

  const cargarTodo = async () => {
    setLoading(true);
    try {
      const [r, c, s, p] = await Promise.all([
        mostrarReservas(),
        mostrarClientes(),
        mostrarServicios(),
        mostrarPaquetes()
      ]);
      setLista(r || []);
      setClientes(c || []);
      setServicios(s || []);
      setPaquetes(p || []);
    } catch (error) {
      console.error("Error cargando reservas:", error);
      alert("No se pudo cargar las reservas.");
    } finally {
      setLoading(false);
    }
  };

  const abrirAgregar = () => setModalAgregar(true);

  const abrirEditar = (r) => {
    setReservaEditar(r);
    setModalEditar(true);
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar reserva?")) return;
    try {
      await borrarReserva(id);
      cargarTodo();
    } catch (error) {
      console.error("Error al eliminar reserva:", error);
      alert("No se pudo eliminar.");
    }
  };

  const lookupCliente = (id) =>
    clientes.find(c => c.ID_CLIENTE === id)?.NOMBRE || "—";

  const lookupServicio = (id) =>
    servicios.find(s => s.ID_SERVICIO === id)?.NOMBRE || "—";

  const lookupPaquete = (id) =>
    paquetes.find(p => p.ID_PAQUETE === id)?.NOMBRE || "—";

  return (
    <div className="reservas-container">
      <div className="reservas-header">
        <h1>Gestión de Reservas</h1>
        <button className="btn-add-reserva" onClick={abrirAgregar}>
          + Nueva Reserva
        </button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table className="reservas-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Paquete</th>
              <th>Fecha Evento</th>
              <th>Lugar</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {lista.map(r => (
              <tr key={r.ID_RESERVA}>
                <td>{r.ID_RESERVA}</td>
                <td>{lookupCliente(r.ID_CLIENTE)}</td>
                <td>{lookupServicio(r.ID_SERVICIO)}</td>
                <td>{lookupPaquete(r.ID_PAQUETE)}</td>
                <td>{r.FECHA_EVENTO}</td>
                <td>{r.LUGAR}</td>
                <td className={`estado-${String(r.ESTADO || "").toLowerCase()}`}>
                  {r.ESTADO}
                </td>
                <td>
                  <button className="btn-edit" onClick={() => abrirEditar(r)}>
                    Editar
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => eliminar(r.ID_RESERVA)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ModalAgregarReserva
        isOpen={modalAgregar}
        toggle={() => setModalAgregar(false)}
        recargar={cargarTodo}
        clientes={clientes}
        servicios={servicios}
        paquetes={paquetes}
      />

      <ModalEditarReserva
        isOpen={modalEditar}
        toggle={() => setModalEditar(false)}
        data={reservaEditar}
        recargar={cargarTodo}
        clientes={clientes}
        servicios={servicios}
        paquetes={paquetes}
      />
    </div>
  );
};

export default ReservasManager;

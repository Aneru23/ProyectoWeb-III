import React, { useEffect, useState } from "react";
import {
  mostrarTestimonios,
  borrarTestimonio
} from "../services/testimoniosService";

import { mostrarClientes } from "../services/clienteService";

import "./estilos/testimoniosManager.css";

import ModalAgregarTestimonio from "./components/ModalAgregarTestimonio";
import ModalEditarTestimonio from "./components/ModalEditarTestimonio";

const TestimoniosManager = () => {
  const [lista, setLista] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [testimonioEditar, setTestimonioEditar] = useState(null);

  useEffect(() => {
    cargarTodo();
  }, []);

  const cargarTodo = async () => {
    setLoading(true);
    try {
      const [t, c] = await Promise.all([
        mostrarTestimonios(),
        mostrarClientes()
      ]);
      setLista(t || []);
      setClientes(c || []);
    } catch (error) {
      console.error("Error cargando testimonios:", error);
      alert("No se pudieron cargar los testimonios.");
    } finally {
      setLoading(false);
    }
  };

  const lookupCliente = (id) =>
    clientes.find(c => c.ID_CLIENTE === id)?.NOMBRE || "—";

  const abrirAgregar = () => setModalAgregar(true);

  const abrirEditar = (t) => {
    setTestimonioEditar(t);
    setModalEditar(true);
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar testimonio?")) return;
    try {
      await borrarTestimonio(id);
      cargarTodo();
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar.");
    }
  };

  return (
    <div className="testimonios-container">
      <div className="testimonios-header">
        <h1>Gestión de Testimonios</h1>
        <button className="btn-add-testimonio" onClick={abrirAgregar}>
          + Nuevo Testimonio
        </button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table className="testimonios-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Mensaje</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {lista.map(t => (
              <tr key={t.ID_TESTIMONIO}>
                <td>{t.ID_TESTIMONIO}</td>
                <td>{lookupCliente(t.ID_CLIENTE)}</td>
                <td>{t.MENSAJE}</td>
                <td>{t.FECHA}</td>
                <td>
                  <button className="btn-edit" onClick={() => abrirEditar(t)}>
                    Editar
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => eliminar(t.ID_TESTIMONIO)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}

      <ModalAgregarTestimonio
        isOpen={modalAgregar}
        toggle={() => setModalAgregar(false)}
        recargar={cargarTodo}
        clientes={clientes}
      />

      <ModalEditarTestimonio
        isOpen={modalEditar}
        toggle={() => setModalEditar(false)}
        data={testimonioEditar}
        recargar={cargarTodo}
        clientes={clientes}
      />
    </div>
  );
};

export default TestimoniosManager;

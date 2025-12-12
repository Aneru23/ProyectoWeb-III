import React, { useEffect, useState } from "react";
import {
  mostrarPaquetes,
  borrarPaquete
} from "../services/paqueteService";

import { mostrarServicios } from "../services/servicioService"; // para el select en modales

import "./estilos/paquetesManager.css";

import ModalAgregarPaquete from "./components/ModalAgregarPaquete";
import ModalEditarPaquete from "./components/ModalEditarPaquete";

const PaquetesManager = () => {
  const [lista, setLista] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(false);

  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [paqueteEditar, setPaqueteEditar] = useState(null);

  useEffect(() => {
    cargarTodo();
  }, []);

  const cargarTodo = async () => {
    setLoading(true);
    try {
      const [pkgs, svs] = await Promise.all([mostrarPaquetes(), mostrarServicios()]);
      setLista(pkgs || []);
      setServicios(svs || []);
    } catch (error) {
      console.error("Error cargando paquetes/servicios:", error);
      alert("No se pudo cargar paquetes o servicios.");
    } finally {
      setLoading(false);
    }
  };

  const abrirAgregar = () => setModalAgregar(true);

  const abrirEditar = (p) => {
    setPaqueteEditar(p);
    setModalEditar(true);
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar paquete?")) return;
    try {
      await borrarPaquete(id);
      cargarTodo();
    } catch (error) {
      console.error("Error al eliminar paquete:", error);
      alert("No se pudo eliminar el paquete.");
    }
  };

  return (
    <div className="paquetes-container">
      <div className="paquetes-header">
        <h1>Gestión de Paquetes</h1>
        <button className="btn-add-paquete" onClick={abrirAgregar}>+ Nuevo Paquete</button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table className="paquetes-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Servicio</th>
              <th>Nombre</th>
              <th>Precio (Bs)</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {lista.map(p => (
              <tr key={p.ID_PAQUETE}>
                <td>{p.ID_PAQUETE}</td>
                <td>{p.ID_SERVICIO}</td> {/* si quieres mostrar nombre del servicio reemplaza por lookup */}
                <td>{p.NOMBRE}</td>
                <td>{p.PRECIO}</td>
                <td>{p.DESCRIPCION}</td>
                <td>
                  <button className="btn-edit" onClick={() => abrirEditar(p)}>Editar</button>
                  <button className="btn-delete" onClick={() => eliminar(p.ID_PAQUETE)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ModalAgregarPaquete
        isOpen={modalAgregar}
        toggle={() => setModalAgregar(!modalAgregar)}
        recargar={cargarTodo}
        servicios={servicios} // lista de servicios para el select
      />

      <ModalEditarPaquete
        isOpen={modalEditar}
        toggle={() => setModalEditar(!modalEditar)}
        data={paqueteEditar}
        recargar={cargarTodo}
        servicios={servicios}
      />
    </div>
  );
};

export default PaquetesManager;

import React, { useEffect, useState } from "react";
import {
  mostrarServicios,
  borrarServicio,
} from "../services/servicioService";

import "./estilos/serviciosManager.css";

import ModalAgregarServicio from "./components/ModalAgregarServicio";
import ModalEditarServicio from "./components/ModalEditarServicio";

const ServiciosManager = () => {
  const [lista, setLista] = useState([]);
  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [servicioEditar, setServicioEditar] = useState(null);

  useEffect(() => {
    cargarServicios();
  }, []);

  const cargarServicios = async () => {
    try {
      const data = await mostrarServicios();
      setLista(data);
    } catch (error) {
      console.error("Error al cargar servicios:", error);
    }
  };

  const abrirAgregar = () => setModalAgregar(true);

  const abrirEditar = (item) => {
    setServicioEditar(item);
    setModalEditar(true);
  };

  const eliminar = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este servicio?")) return;

    try {
      await borrarServicio(id);
      cargarServicios();
    } catch (error) {
      console.error("Error al eliminar servicio:", error);
    }
  };

  return (
    <div className="servicios-container">
      <h1>Administrar Servicios</h1>

      <button onClick={abrirAgregar} className="btn-add-servicio">
        + Añadir Servicio
      </button>

      <table className="tabla-servicios">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((s) => (
            <tr key={s.ID_SERVICIO}>
              <td>{s.ID_SERVICIO}</td>
              <td>{s.NOMBRE}</td>
              <td>{s.DESCRIPCION}</td>
              <td>Bs. {s.PRECIO}</td>
              <td>{s.FECHA_CREACION?.substring(0, 10)}</td>

              <td>
                <button
                  onClick={() => abrirEditar(s)}
                  className="btn-editar"
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminar(s.ID_SERVICIO)}
                  className="btn-eliminar"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODALES */}
      <ModalAgregarServicio
        isOpen={modalAgregar}
        toggle={() => setModalAgregar(false)}
        recargar={cargarServicios}
      />

      <ModalEditarServicio
        isOpen={modalEditar}
        toggle={() => setModalEditar(false)}
        recargar={cargarServicios}
        data={servicioEditar}
      />
    </div>
  );
};

export default ServiciosManager;

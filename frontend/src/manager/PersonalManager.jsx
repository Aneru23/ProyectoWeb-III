// src/Manager/PersonalManager.jsx
import React, { useEffect, useState } from "react";
import { mostrarPersonal, eliminarPersonal } from "../services/personalService.js";

import "../manager/estilos/admi.css";

import ModalAgregarPersonal from "./components/ModalAgregarPersonal";
import ModalEditarPersonal from "./components/ModalEditarPersonal";

const PersonalManager = () => {
  const [lista, setLista] = useState([]);

  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [personalEditar, setPersonalEditar] = useState(null);

  useEffect(() => {
    cargarPersonal();
  }, []);

  const cargarPersonal = async () => {
    try {
      const data = await mostrarPersonal();
      setLista(data);
    } catch (error) {
      console.error("Error al cargar personal:", error);
    }
  };

  const abrirAgregar = () => setModalAgregar(true);

  const abrirEditar = (pers) => {
    setPersonalEditar(pers);
    setModalEditar(true);
  };

  const eliminar = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este personal?")) return;

    try {
      await eliminarPersonal(id);
      cargarPersonal();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <div>

      <h1>Administrar Personal</h1>

      <button 
        onClick={abrirAgregar}
        className="btn-add"
      >
        + Añadir Personal
      </button>

      <table className="tabla-manager">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Rol</th>
            <th>Teléfono</th>
            <th>Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((p) => (
            <tr key={p.ID_PERSONAL}>
              <td>{p.ID_PERSONAL}</td>
              <td>{p.NOMBRE}</td>
              <td>{p.ROL}</td>
              <td>{p.TELEFONO}</td>
              <td>{p.FECHA_REGISTRO?.substring(0,10)}</td>

              <td>
                <button 
                  onClick={() => abrirEditar(p)}
                  className="btn-editar"
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminar(p.ID_PERSONAL)}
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
      <ModalAgregarPersonal 
        isOpen={modalAgregar}
        toggle={() => setModalAgregar(false)}
        recargar={cargarPersonal}
      />

      <ModalEditarPersonal 
        isOpen={modalEditar}
        toggle={() => setModalEditar(false)}
        recargar={cargarPersonal}
        data={personalEditar}
      />

    </div>
  );
};

export default PersonalManager;
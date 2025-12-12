import React, { useEffect, useState } from "react";
import {
  mostrarClientes,
  borrarCliente,
} from "../services/clienteService";

import ModalAgregarCliente from "./components/ModalAgregarCliente";
import ModalEditarCliente from "./components/ModalEditarCliente";

import "./estilos/clientesManager.css";

const ClientesManager = () => {
  const [clientes, setClientes] = useState([]);
  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);

  const cargarClientes = async () => {
    const data = await mostrarClientes();
    setClientes(data);
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const eliminar = async (id) => {
    await borrarCliente(id);
    cargarClientes();
  };

  return (
    <div className="clientes-container">

      <div className="clientes-header">
        <h2>Gestión de Clientes</h2>
        <button
          className="btn-add"
          onClick={() => setModalAgregar(true)}
        >
          + Añadir Cliente
        </button>
      </div>

      <table className="clientes-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Fecha Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {clientes.map((c) => (
            <tr key={c.ID_CLIENTE}>
              <td>{c.ID_CLIENTE}</td>
              <td>{c.NOMBRE}</td>
              <td>{c.CORREO}</td>
              <td>{c.TELEFONO}</td>
              <td>{c.FECHA_REGISTRO}</td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => {
                    setClienteSeleccionado(c);
                    setModalEditar(true);
                  }}
                >
                  Editar
                </button>

                <button
                  className="btn-delete"
                  onClick={() => eliminar(c.ID_CLIENTE)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalAgregar && (
        <ModalAgregarCliente
          isOpen={modalAgregar}
          toggle={() => setModalAgregar(false)}
          recargar={cargarClientes}
        />
      )}

      {modalEditar && (
        <ModalEditarCliente
          isOpen={modalEditar}
          toggle={() => setModalEditar(false)}
          data={clienteSeleccionado}
          recargar={cargarClientes}
        />
      )}
    </div>
  );
};

export default ClientesManager;

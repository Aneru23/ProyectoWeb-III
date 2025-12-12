import React, { useState } from "react";
import { añadirNuevoCliente } from "../../services/clienteService";
import "../estilos/clientesManager.css";

const ModalAgregarCliente = ({ isOpen, toggle, recargar }) => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  if (!isOpen) return null;

  const guardar = async () => {
    await añadirNuevoCliente({
      NOMBRE: nombre,
      CORREO: correo,
      TELEFONO: telefono,
    });

    recargar();
    toggle();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Agregar Cliente</h3>

        <label>Nombre</label>
        <input value={nombre} onChange={e => setNombre(e.target.value)} />

        <label>Correo</label>
        <input value={correo} onChange={e => setCorreo(e.target.value)} />

        <label>Teléfono</label>
        <input value={telefono} onChange={e => setTelefono(e.target.value)} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardar}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarCliente;

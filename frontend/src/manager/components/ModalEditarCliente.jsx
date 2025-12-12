import React, { useEffect, useState } from "react";
import { modificarCliente } from "../../services/clienteService";
import "../estilos/clientesManager.css";

const ModalEditarCliente = ({ isOpen, toggle, data, recargar }) => {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  useEffect(() => {
    if (data) {
      setNombre(data.NOMBRE);
      setCorreo(data.CORREO);
      setTelefono(data.TELEFONO);
    }
  }, [data]);

  if (!isOpen) return null;

  const guardar = async () => {
    await modificarCliente(data.ID_CLIENTE, {
      NOMBRE: nombre,
      CORREO: correo,
      TELEFONO: telefono
    });

    recargar();
    toggle();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Editar Cliente</h3>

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

export default ModalEditarCliente;

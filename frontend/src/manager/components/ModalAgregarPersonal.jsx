import React, { useState } from "react";
import { añadirPersonal } from "../../services/personalService";
import "../estilos//personalManager.css";

const ModalAgregarPersonal = ({ isOpen, toggle, recargar }) => {
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  const [telefono, setTelefono] = useState("");

  if (!isOpen) return null;

  const guardar = async () => {
    const nuevo = {
      NOMBRE: nombre,
      ROL: rol,
      TELEFONO: telefono
      // FECHA_REGISTRO lo pone tu backend automáticamente
    };

    try {
      await añadirPersonal(nuevo);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error al añadir personal:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Añadir Personal</h3>

        <label>Nombre</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <label>Rol</label>
        <input value={rol} onChange={(e) => setRol(e.target.value)} />

        <label>Teléfono</label>
        <input value={telefono} onChange={(e) => setTelefono(e.target.value)} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardar}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>

      </div>
    </div>
  );
};

export default ModalAgregarPersonal;

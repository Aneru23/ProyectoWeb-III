import React, { useState, useEffect } from "react";
import { actualizarPersonal } from "../../services/personalService";
import "../estilos//personalManager.css";

const ModalEditarPersonal = ({ isOpen, toggle, data, recargar }) => {
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  const [telefono, setTelefono] = useState("");

  useEffect(() => {
    if (data) {
      setNombre(data.NOMBRE);
      setRol(data.ROL);
      setTelefono(data.TELEFONO);
    }
  }, [data]);

  if (!isOpen) return null;

  const guardarCambios = async () => {
    const actualizado = {
      NOMBRE: nombre,
      ROL: rol,
      TELEFONO: telefono
    };

    await actualizarPersonal(data.ID_PERSONAL, actualizado);
    recargar();
    toggle();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Editar Personal</h3>

        <label>Nombre</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <label>Rol</label>
        <input value={rol} onChange={(e) => setRol(e.target.value)} />

        <label>Teléfono</label>
        <input value={telefono} onChange={(e) => setTelefono(e.target.value)} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardarCambios}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>

      </div>
    </div>
  );
};

export default ModalEditarPersonal;

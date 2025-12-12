import React, { useState } from "react";
import { añadirNuevoServicio } from "../../services/servicioService";
import "../estilos/serviciosManager.css";

const ModalAgregarServicio = ({ isOpen, toggle, recargar }) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");

  if (!isOpen) return null;

  const guardar = async () => {
    const nuevo = {
      NOMBRE: nombre,
      DESCRIPCION: descripcion,
      PRECIO: precio,
    };

    try {
      await añadirNuevoServicio(nuevo);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error al añadir servicio:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Añadir Servicio</h3>

        <label>Nombre</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <label>Descripción</label>
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

        <label>Precio (Bs)</label>
        <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardar}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>

      </div>
    </div>
  );
};

export default ModalAgregarServicio;

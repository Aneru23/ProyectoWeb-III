import React, { useState, useEffect } from "react";
import { modificarServicio } from "../../services/servicioService.js";
import "../estilos/serviciosManager.css";

const ModalEditarServicio = ({ isOpen, toggle, data, recargar }) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");

  useEffect(() => {
    if (data) {
      setNombre(data.NOMBRE);
      setDescripcion(data.DESCRIPCION);
      setPrecio(data.PRECIO);
    }
  }, [data]);

  if (!isOpen) return null;

  const guardarCambios = async () => {
    const actualizado = {
      NOMBRE: nombre,
      DESCRIPCION: descripcion,
      PRECIO: precio,
    };

    await modificarServicio(data.ID_SERVICIO, actualizado);
    recargar();
    toggle();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Editar Servicio</h3>

        <label>Nombre</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <label>Descripción</label>
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

        <label>Precio</label>
        <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardarCambios}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>

      </div>
    </div>
  );
};

export default ModalEditarServicio;

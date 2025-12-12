import React, { useEffect, useState } from "react";
import { modificarPaquete } from "../../services/paqueteService";
import "../estilos/paquetesManager.css";

const ModalEditarPaquete = ({ isOpen, toggle, data, recargar, servicios = [] }) => {
  const [form, setForm] = useState({
    ID_SERVICIO: "",
    NOMBRE: "",
    PRECIO: "",
    DESCRIPCION: ""
  });

  useEffect(() => {
    if (data) {
      setForm({
        ID_SERVICIO: data.ID_SERVICIO || "",
        NOMBRE: data.NOMBRE || "",
        PRECIO: data.PRECIO || "",
        DESCRIPCION: data.DESCRIPCION || ""
      });
    }
  }, [data]);

  if (!isOpen || !data) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const guardar = async () => {
    try {
      await modificarPaquete(data.ID_PAQUETE, {
        ID_SERVICIO: form.ID_SERVICIO || null,
        NOMBRE: form.NOMBRE,
        PRECIO: form.PRECIO,
        DESCRIPCION: form.DESCRIPCION
      });
      recargar();
      toggle();
    } catch (error) {
      console.error("Error al editar paquete:", error);
      alert("No se pudo guardar los cambios.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Editar Paquete</h3>

        <label>Servicio (opcional)</label>
        <select name="ID_SERVICIO" value={form.ID_SERVICIO} onChange={handleChange}>
          <option value="">-- Seleccione --</option>
          {servicios.map(s => (
            <option key={s.ID_SERVICIO} value={s.ID_SERVICIO}>{s.NOMBRE}</option>
          ))}
        </select>

        <label>Nombre</label>
        <input name="NOMBRE" value={form.NOMBRE} onChange={handleChange} />

        <label>Precio (Bs)</label>
        <input name="PRECIO" type="number" value={form.PRECIO} onChange={handleChange} />

        <label>Descripción</label>
        <textarea name="DESCRIPCION" value={form.DESCRIPCION} onChange={handleChange} />

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardar}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditarPaquete;

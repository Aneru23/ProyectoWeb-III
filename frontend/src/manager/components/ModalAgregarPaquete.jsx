import React, { useState } from "react";
import { añadirNuevoPaquete } from "../../services/paqueteService";
import "../estilos/paquetesManager.css";

const ModalAgregarPaquete = ({ isOpen, toggle, recargar, servicios = [] }) => {
  const [form, setForm] = useState({
    ID_SERVICIO: "",
    NOMBRE: "",
    PRECIO: "",
    DESCRIPCION: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const guardar = async () => {
    if (!form.NOMBRE || !form.PRECIO) {
      alert("Nombre y precio son obligatorios");
      return;
    }

    try {
      await añadirNuevoPaquete({
        ID_SERVICIO: form.ID_SERVICIO || null,
        NOMBRE: form.NOMBRE,
        PRECIO: form.PRECIO,
        DESCRIPCION: form.DESCRIPCION
      });
      recargar();
      toggle();
      setForm({ ID_SERVICIO: "", NOMBRE: "", PRECIO: "", DESCRIPCION: "" });
    } catch (error) {
      console.error("Error al añadir paquete:", error);
      alert("No se pudo añadir el paquete.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Nuevo Paquete</h3>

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

export default ModalAgregarPaquete;

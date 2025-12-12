import React, { useState } from "react";
import { añadirTestimonio } from "../../services/testimoniosService";

const ModalAgregarTestimonio = ({ isOpen, toggle, recargar, clientes }) => {
  const [form, setForm] = useState({
    ID_CLIENTE: "",
    MENSAJE: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async () => {
    try {
      await añadirTestimonio(form);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error agregando:", error);
      alert("No se pudo agregar el testimonio.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Agregar Testimonio</h2>

        <label>Cliente</label>
        <select
          name="ID_CLIENTE"
          value={form.ID_CLIENTE}
          onChange={handleChange}
        >
          <option value="">Seleccione...</option>
          {clientes.map(c => (
            <option key={c.ID_CLIENTE} value={c.ID_CLIENTE}>
              {c.NOMBRE}
            </option>
          ))}
        </select>

        <label>Mensaje</label>
        <textarea
          name="MENSAJE"
          value={form.MENSAJE}
          onChange={handleChange}
        />

        <div className="modal-actions">
          <button onClick={guardar} className="btn-confirm">Guardar</button>
          <button onClick={toggle} className="btn-cancel">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalAgregarTestimonio;

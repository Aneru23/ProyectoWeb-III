import React, { useState, useEffect } from "react";
import { modificarTestimonio } from "../../services/testimoniosService";

const ModalEditarTestimonio = ({ isOpen, toggle, data, recargar, clientes }) => {
  const [form, setForm] = useState({
    ID_CLIENTE: "",
    MENSAJE: ""
  });

  useEffect(() => {
    if (data) {
      setForm({
        ID_CLIENTE: data.ID_CLIENTE,
        MENSAJE: data.MENSAJE
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async () => {
    try {
      await modificarTestimonio(data.ID_TESTIMONIO, form);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error editando:", error);
      alert("No se pudo editar.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Editar Testimonio</h2>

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

export default ModalEditarTestimonio;

import React, { useEffect, useState } from "react";
import { modificarReserva } from "../../services/reservaService";
import "../estilos/reservasManager.css";

const ModalEditarReserva = ({
  isOpen,
  toggle,
  data,
  recargar,
  clientes,
  servicios,
  paquetes
}) => {

  const [form, setForm] = useState({
    ID_CLIENTE: "",
    ID_SERVICIO: "",
    ID_PAQUETE: "",
    FECHA_EVENTO: "",
    LUGAR: "",
    ESTADO: ""
  });

  useEffect(() => {
    if (data) {
      setForm({
        ID_CLIENTE: data.ID_CLIENTE,
        ID_SERVICIO: data.ID_SERVICIO,
        ID_PAQUETE: data.ID_PAQUETE,
        FECHA_EVENTO: data.FECHA_EVENTO,
        LUGAR: data.LUGAR,
        ESTADO: data.ESTADO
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
      await modificarReserva(data.ID_RESERVA, form);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error al editar reserva:", error);
      alert("No se pudo guardar los cambios.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Editar Reserva #{data.ID_RESERVA}</h3>

        <label>Cliente</label>
        <select name="ID_CLIENTE" value={form.ID_CLIENTE} onChange={handleChange}>
          {clientes.map(c => (
            <option key={c.ID_CLIENTE} value={c.ID_CLIENTE}>{c.NOMBRE}</option>
          ))}
        </select>

        <label>Servicio</label>
        <select name="ID_SERVICIO" value={form.ID_SERVICIO} onChange={handleChange}>
          {servicios.map(s => (
            <option key={s.ID_SERVICIO} value={s.ID_SERVICIO}>{s.NOMBRE}</option>
          ))}
        </select>

        <label>Paquete</label>
        <select name="ID_PAQUETE" value={form.ID_PAQUETE} onChange={handleChange}>
          <option value="">-- Ninguno --</option>
          {paquetes.map(p => (
            <option key={p.ID_PAQUETE} value={p.ID_PAQUETE}>{p.NOMBRE}</option>
          ))}
        </select>

        <label>Fecha del Evento</label>
        <input name="FECHA_EVENTO" type="date" value={form.FECHA_EVENTO} onChange={handleChange} />

        <label>Lugar</label>
        <input name="LUGAR" value={form.LUGAR} onChange={handleChange} />

        <label>Estado</label>
        <select name="ESTADO" value={form.ESTADO} onChange={handleChange}>
          <option>Pendiente</option>
          <option>Confirmada</option>
          <option>Cancelada</option>
        </select>

        <div className="modal-buttons">
          <button className="btn-guardar" onClick={guardar}>Guardar</button>
          <button className="btn-cancelar" onClick={toggle}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditarReserva;

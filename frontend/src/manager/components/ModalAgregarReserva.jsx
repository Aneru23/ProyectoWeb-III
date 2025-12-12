import React, { useState } from "react";
import { añadirNuevaReserva } from "../../services/reservaService";
import "../estilos/reservasManager.css";

const ModalAgregarReserva = ({
  isOpen,
  toggle,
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
    ESTADO: "Pendiente"
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const guardar = async () => {
    try {
      await añadirNuevaReserva(form);
      recargar();
      toggle();
    } catch (error) {
      console.error("Error al añadir reserva:", error);
      alert("No se pudo guardar la reserva.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Nueva Reserva</h3>

        <label>Cliente</label>
        <select name="ID_CLIENTE" value={form.ID_CLIENTE} onChange={handleChange}>
          <option value="">-- Seleccionar --</option>
          {clientes.map(c => (
            <option key={c.ID_CLIENTE} value={c.ID_CLIENTE}>{c.NOMBRE}</option>
          ))}
        </select>

        <label>Servicio</label>
        <select name="ID_SERVICIO" value={form.ID_SERVICIO} onChange={handleChange}>
          <option value="">-- Seleccionar --</option>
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

export default ModalAgregarReserva;

  import React, { useState, useEffect } from "react";
  import "../estilos/modalReserva.css";
  import { mostrarClientes, mostrarPaquetes, crearReserva } from "../services/reservaService";
  import ReCAPTCHA from "react-google-recaptcha";

  const ModalReserva = ({ isOpen, toggle, reservaEditar, reservas, setReservas }) => {
    const [clientes, setClientes] = useState([]);
    const [paquetes, setPaquetes] = useState([]);

    const [clienteId, setClienteId] = useState("");
    const [paqueteId, setPaqueteId] = useState("");
    const [fecha, setFecha] = useState("");
    const [lugar, setLugar] = useState("");

    // Cargar datos desde la API
    useEffect(() => {
      const cargarDatos = async () => {
        try {
          const clientesData = await mostrarClientes();
          const paquetesData = await mostrarPaquetes();
          setClientes(clientesData);
          setPaquetes(paquetesData);
        } catch (error) {
          console.error("Error al cargar datos:", error);
        }
      };
      cargarDatos();
    }, []);

    // Cargar datos si estamos editando
    useEffect(() => {
      if (reservaEditar) {
        setClienteId(reservaEditar.ID_CLIENTE);
        setPaqueteId(reservaEditar.ID_PAQUETE);
        setFecha(reservaEditar.FECHA_EVENTO);
        setLugar(reservaEditar.LUGAR);
      } else {
        setClienteId("");
        setPaqueteId("");
        setFecha("");
        setLugar("");
      }
    }, [reservaEditar]);

    const guardarReserva = async () => {
      const nuevaReserva = {
        ID_CLIENTE: clienteId,
        ID_PAQUETE: paqueteId,
        FECHA_EVENTO: fecha,
        LUGAR: lugar,
        ESTADO: "Pendiente",
      };

      try {
        const resultado = await crearReserva(nuevaReserva);

        if (reservaEditar) {
          const actualizadas = reservas.map((r) =>
            r.ID_RESERVA === reservaEditar.ID_RESERVA ? resultado : r
          );
          setReservas(actualizadas);
        } else {
          setReservas([...reservas, resultado]);
        }

        toggle();
      } catch (error) {
        console.error("Error al guardar reserva:", error);
      }
    };
    const recaptchaRef = React.createRef();
  const siteKey = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"; // clave de test de Google

    if (!isOpen) return null;

    return (
      <div className="modal-overlay">
        <div className="modal-contenido">
          <h2>{reservaEditar ? "Editar Reserva" : "Nueva Reserva"}</h2>

          <label>Cliente</label>
          <select value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
            <option value="">Selecciona un cliente</option>
            {clientes.map((c) => (
              <option key={c.ID_CLIENTE} value={c.ID_CLIENTE}>
                {c.NOMBRE}
              </option>
            ))}
          </select>

          <label>Paquete</label>
          <select value={paqueteId} onChange={(e) => setPaqueteId(e.target.value)}>
            <option value="">Selecciona un paquete</option>
            {paquetes.map((p) => (
              <option key={p.ID_PAQUETE} value={p.ID_PAQUETE}>
                {p.NOMBRE}
              </option>
            ))}
          </select>

          <label>Fecha del Evento</label>
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />

          <label>Lugar</label>
          <input type="text" value={lugar} onChange={(e) => setLugar(e.target.value)} />

          <div className="modal-botones">
            <button className="btn-guardar" onClick={guardarReserva}>
              Guardar
            </button>
            <button className="btn-cancelar" onClick={toggle}>
              Cancelar
            </button>
          </div>
        </div>
      </div>
    );
  };

  export default ModalReserva;

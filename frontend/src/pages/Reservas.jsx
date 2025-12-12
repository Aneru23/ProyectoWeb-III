import React, { useState } from "react";
import "../estilos/reservas.css";
import "../Estilos/fondo.css";
import ModalReserva from "../componentes/ModalReserva";

const Reservas = () => {
  // simulacion de reservas de un cliente
  const [reservas, setReservas] = useState([
    { id: 1, cliente: "Juan Pérez", paquete: "Paquete 2", fecha: "2025-12-12" },
    { id: 2, cliente: "Juan Pérez", paquete: "Paquete 4", fecha: "2025-10-05" },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [reservaEditar, setReservaEditar] = useState(null);

  // modal nueva reserva
  const nuevaReserva = () => {
    setReservaEditar(null);
    setModalOpen(true);
  };

  //modal para editar reserva existente
  const editarReserva = (reserva) => {
    setReservaEditar(reserva);
    setModalOpen(true);
  };

  // Eliminar reserva
  const eliminarReserva = (id) => {
    setReservas(reservas.filter((r) => r.id !== id));
  };

  return (
    <div className="reservas-container">
      <h2>Mis Reservas</h2>

      <button className="btn-agregar" onClick={nuevaReserva}>
        Nueva Reserva
      </button>

      <div className="reservas-lista">
        {reservas.length === 0 ? (
          <p>No tienes reservas registradas.</p>
        ) : (
          reservas.map((reserva) => (
            <div className="reserva-card" key={reserva.id}>
              <h3>{reserva.paquete}</h3>
              <p><strong>Cliente:</strong> {reserva.cliente}</p>
              <p><strong>Fecha:</strong> {reserva.fecha}</p>

              <div className="card-botones">
                <button className="btn-editar" onClick={() => editarReserva(reserva)}>
                  Editar
                </button>

                <button className="btn-eliminar" onClick={() => eliminarReserva(reserva.id)}>
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <ModalReserva
          isOpen={modalOpen}
          toggle={() => setModalOpen(false)}
          reservaEditar={reservaEditar}
          setReservas={setReservas}
          reservas={reservas}
        />
      )}
    </div>
  );
};

export default Reservas;

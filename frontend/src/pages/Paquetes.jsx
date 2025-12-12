import React, { useState } from "react";
import "../Estilos/paquetes.css";
import img38 from "../assets/Img/38.jpg";
import img39 from "../assets/Img/39.jpg";
import img40 from "../assets/Img/40.jpg";
import img41 from "../assets/Img/41.jpg";
import img20 from "../assets/Img/20.jpg";
import img42 from "../assets/Img/42.jpg";
import img43 from "../assets/Img/43.jpg";
import img44 from "../assets/Img/44.jpg";

const Paquetes = () => {
  const paquetes = [
    {
      titulo: "Paquete Básico",
      descripcion:
        "Ideal para eventos pequeños, reuniones o reuniones sociales; incluye equipo de sonido esencial y quizás un DJ por un tiempo limitado.",
        imagen: img40,
    },
    {
      titulo: "Paquete Intermedio/Completo",
      descripcion:
        "Para fiestas y eventos medianos, integran más potencia de sonido, más micrófonos, transporte, DJ y animación profesional.",
        imagen: img41,
    },
    {
      titulo: "Paquete Premium/VIP",
      descripcion:
        "Cubren grandes eventos, bodas o fiestas temáticas, añadiendo servicios como filmación profesional (con cámaras y drones), iluminación, efectos especiales y DJ/animador especializado.",
      imagen: img38,
    },
    {
      titulo: "Solo DJ",
      descripcion: "Sesiones de música por tanda (ej. 2 tandas de 45 min).",
      imagen: img39,
    },
    {
      titulo: "Filmación y Fotografía",
      descripcion: "Con cámaras profesionales, drones, para capturar el evento.",
      imagen: img20,
    },
    {
      titulo: "Animación",
      descripcion: "Presentadores, maestros de ceremonias y personal de apoyo.",
      imagen: img42,
    },
    {
      titulo: "Transporte",
      descripcion: "Para llevar el equipo al lugar del evento.",
      imagen: img43,
    },
    {
      titulo: "Servicios Combinados",
      descripcion:
        "Puedes armar tu paquete personalizado combinando DJ, filmación, animación y transporte.",
        imagen: img44,
    },
  ];

  return (
    <main className="reservas-container">
      <h2>Página de Paquetes</h2>
      <div className="paquetes-lista">
        {paquetes.map((paq, index) => (
          <div className="reserva-card" key={index}>
            {paq.imagen && (
              <img src={paq.imagen} alt={paq.titulo} className="card-img" />
            )}
            <h3>{paq.titulo}</h3>
            <p>{paq.descripcion}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Paquetes;


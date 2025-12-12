import React, { useEffect, useState } from "react";
import "../estilos/personal.css";
import { mostrarPersonal } from "../services/personalService";

// IMÁGENES DE DEFAULT SEGÚN ROL (OPCIONAL)
import dueño from "../assets/Img/45.jpg";
import animador from "../assets/Img/46.jpg";
import dj from "../assets/Img/47.jpg";

const Personal = () => {
  const [staff, setStaff] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const datos = await mostrarPersonal();
        setStaff(datos);
      } catch (error) {
        console.error("Error al cargar personal:", error);
      }
    };

    cargarDatos();
  }, []);

  const imagenPorRol = (rol) => {
    if (rol.toLowerCase().includes("dueño")) return dueño;
    if (rol.toLowerCase().includes("animador")) return animador;
    if (rol.toLowerCase().includes("dj") || rol.toLowerCase().includes("sonido")) return dj;
    return rol; 
  };

  return (
    <div className="personal-container">
      <h2 className="personal-title">EL PERSONAL</h2>

      {staff.map((persona, index) => (
        <div
          key={index}
          className={`personal-card ${
            index % 2 === 0 ? "left" : "right"
          }`}
        >
          <img
            src={imagenPorRol(persona.ROL)}
            alt="personal"
            className="personal-img"
          />

          <div className="personal-info">
            <h3>{persona.NOMBRE}</h3>
            <p><strong>Rol:</strong> {persona.ROL}</p>
            <p><strong>Teléfono:</strong> {persona.TELEFONO}</p>
            <p><strong>Registrado:</strong> {persona.FECHA_REGISTRO?.substring(0, 10)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Personal;


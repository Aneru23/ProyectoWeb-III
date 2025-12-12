import React, { useState } from "react";
import { Star } from "lucide-react";
import '../Estilos/testimonios.css';
import "../Estilos/fondo.css";


const Testimonios = () => {
  const [comentarios, setComentarios] = useState([
    { nombre: "Carlos", calificacion: 5, texto: "Excelente servicio, sonido impecable!" },
    { nombre: "María", calificacion: 4, texto: "Muy buenos equipos y profesionalismo." }
  ]);

  const [nuevoComentario, setNuevoComentario] = useState({
    nombre: "",
    calificacion: 0,
    texto: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nuevoComentario.nombre || !nuevoComentario.texto || nuevoComentario.calificacion === 0) {
      alert("Completa todos los campos por favor");
      return;
    }

    setComentarios([nuevoComentario, ...comentarios]);

    // Limpiar form
    setNuevoComentario({
      nombre: "",
      calificacion: 0,
      texto: ""
    });
  };

  const setRating = (valor) => {
    setNuevoComentario({ ...nuevoComentario, calificacion: valor });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Testimonios de Nuestros Clientes</h2>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4">

        <label><strong>Tu nombre:</strong></label>
        <input
          type="text"
          className="form-control mb-3"
          value={nuevoComentario.nombre}
          onChange={(e) => setNuevoComentario({ ...nuevoComentario, nombre: e.target.value })}
          placeholder="Escribe tu nombre"
        />

        <label><strong>Calificación:</strong></label>
        <div className="d-flex mb-3">
          {[1, 2, 3, 4, 5].map(num => (
            <Star
              key={num}
              size={28}
              className="me-1"
              onClick={() => setRating(num)}
              style={{ cursor: "pointer" }}
              fill={num <= nuevoComentario.calificacion ? "gold" : "none"}
            />
          ))}
        </div>

        <label><strong>Comentario:</strong></label>
        <textarea
          className="form-control mb-3"
          placeholder="Escribe tu opinión sobre nuestro servicio"
          value={nuevoComentario.texto}
          onChange={(e) => setNuevoComentario({ ...nuevoComentario, texto: e.target.value })}
        />

        <button className="btn btn-primary w-100" type="submit">
          Enviar comentario
        </button>
      </form>

      {/* Lista de comentarios */}
      <h3 className="mb-3">Opiniones recientes</h3>
      {comentarios.length === 0 && (
        <p className="text-muted">Todavía no hay comentarios.</p>
      )}

      {comentarios.map((c, index) => (
        <div key={index} className="card mb-3 p-3 shadow-sm">
          <h5>{c.nombre}</h5>
          <div className="d-flex">
            {[1, 2, 3, 4, 5].map(num => (
              <Star
                key={num}
                size={20}
                fill={num <= c.calificacion ? "gold" : "none"}
              />
            ))}
          </div>
          <p className="mt-2">{c.texto}</p>
        </div>
      ))}
    </div>
  );
};

export default Testimonios;

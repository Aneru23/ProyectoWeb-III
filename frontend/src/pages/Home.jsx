import React from "react";
import "../Estilos/home.css";
import videoFondo from '../assets/Img/VID-1.mp4';
import "../Estilos/video.css";
import Personal from "../componentes/Personal";

const Home = () => {
  return (
    <div className="home-background"> {/* CONTENEDOR DEL FONDO */}
      <div className="home-container">
        <video className="home-video" src={videoFondo} autoPlay loop muted />

        <div className="home-content">
          <h1>Bienvenido a JVC Audiovisual</h1>
          <p>Disfruta de nuestra experiencia multimedia.</p>
        </div>
      </div>

      <Personal />
    </div>
  );
};

export default Home;

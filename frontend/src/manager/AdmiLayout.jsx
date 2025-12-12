import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./estilos/admi.css";

const AdmiLayout = () => {
  return (
    <div className="admi-container">
      
      {/* SIDEBAR */}
      <aside className="admi-sidebar">
        <h2>ADMI</h2>

        <nav>
          <ul>
            <li><Link to="personal">Personal</Link></li>
            <li><Link to="servicios">Servicios</Link></li>
            <li><Link to="reservas">Reservas</Link></li>
            <li><Link to="paquetes">Paquetes</Link></li>
            <li><Link to="testimonios">Testimonios</Link></li>
            <li><Link to="clientes">Clientes</Link></li>
          </ul>
        </nav>
      </aside>

      {/* CONTENIDO */}
      <main className="admi-main">
        <Outlet />
      </main>

    </div>
  );
};

export default AdmiLayout;

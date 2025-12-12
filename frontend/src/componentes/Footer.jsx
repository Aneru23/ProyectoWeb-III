import React from "react";
import "../estilos/footer.css";

// Íconos de lucide-react
import { Facebook, Instagram, Mail, Phone, Music2, MessageCircle } from "lucide-react";
import { SiTiktok } from "react-icons/si"; // TikTok (lucide no tiene)

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Sección 1: Logo */}
        <div className="footer-logo">
          
       <h3> <Music2 size={50} />
        Empresa de Eventos</h3>
          <p>Seminarios</p>
          <p>Conferencias</p>
          <p>Amplificacion</p>
          <p>Pantallas leds y Ecram</p>
        </div>

        {/* Sección 2: Enlaces */}
        <div className="footer-links">
          <h4>Enlaces</h4>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/servicios">Servicios</a></li>
            <li><a href="/paquetes">Paquetes</a></li>
            <li><a href="/testimonios">Testimonios</a></li>
            <li><a href="/reservas">Reservas</a></li>
          </ul>
        </div>

        {/* Sección 3: Contacto */}
        <div className="footer-contact">
          <h4>Contacto</h4>
          <p><Phone size={18} /> +591 67306569 /+591 76247432</p>
          <p><Mail size={18} /> jvcaudiovisual@hotmail.com</p>
          <p><MessageCircle size={18} /> WhatsApp disponible</p>
        </div>

        {/* Sección 4: Redes sociales */}
        <div className="footer-social">
          <h4>Síguenos</h4>
          <div className="social-icons">
            <a href="https://www.facebook.com/jvcaudiiovisual?locale=es_LA" target="_blank">
              <Facebook size={26} />
            </a>
            <a href="https://instagram.com" target="_blank">
              <Instagram size={26} />
            </a>
            <a href="https://www.tiktok.com" target="_blank">
              <SiTiktok size={26} />
            </a>
            <a href="https://wa.me/59167306569" target="_blank">
              <MessageCircle size={26} />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sistema de Amplificación. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;


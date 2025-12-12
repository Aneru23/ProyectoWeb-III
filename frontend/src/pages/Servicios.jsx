import "../Estilos/servicios.css";
import img15 from "../assets/Img/15.jpg"; // Importa correctamente la imagen
import img1 from "../assets/Img/1.jpg";
import img7 from "../assets/Img/7.jpg";
import img3 from "../assets/Img/3.jpg";
import img10 from "../assets/Img/10.jpg";
import img12 from "../assets/Img/12.jpg";
import img14 from "../assets/Img/14.jpg";
import img24 from "../assets/Img/24.jpg";
import img28 from "../assets/Img/28.jpg";

export default function Servicios() {
  const servicios = [
    {
      titulo: "Sonido para eventos",
      descripcion:
        "Incluye la provisión de equipos de audio y técnicos para eventos de distintos tamaños, como licencias, bautizos, bodas, graduaciones y cumpleaños.",
      imagen: img15,
    },
    {
      titulo: "Producción de sonido integral",
      descripcion:
        "Un servicio completo que abarca la planificación, adaptación y montaje de sistemas de sonido específicos para el evento, asegurando una acústica adecuada.",
        imagen: img1,
    },
    {
      titulo: "Equipos audiovisuales y de iluminación",
      descripcion:
        "Suministro de sistemas de sonido, parlantes, iluminación para fiestas, iluminación decorativa y luz de escenario.",
        imagen: img7,
    },
    {
      titulo: "DJ y animación",
      descripcion:
        "Contamos con personal especializado para animar eventos y mezclar música de distintos estilos: instrumental, para bailar, rock latino y más.",
        imagen: img3,
    },
    {
      titulo: "Servicios de karaoke",
      descripcion: "Equipos de karaoke para diversión total durante el evento.",
      imagen: img12,
    },
    {
      titulo: "Filmación y cobertura",
      descripcion:
        "Servicio de filmación de eventos con cámaras profesionales e incluso drones para crear material audiovisual de alta calidad.",
        imagen: img14,
    },
    {
      titulo: "Streaming en vivo",
      descripcion:
        "Transmisión en vivo de tu evento en plataformas digitales para llegar a más público.",
        imagen: img10,
    },
    {
      titulo: "Asesoría técnica",
      descripcion:
        "Consultoría para elegir el mejor sistema de sonido e iluminación según tu evento.",
        imagen: img28,
    },
    {
      titulo: "Montaje de escenarios",
      descripcion:
        "Diseño y montaje de escenarios profesionales para conciertos, conferencias y presentaciones.",
        imagen: img24,
    },
  ];

  return (
    <main className="reservas-container">
      <h2>Servicios Principales</h2>
      <div className="servicios-lista">
        {servicios.map((servicio, index) => (
          <div className="reserva-card" key={index}>
            {servicio.imagen && (
              <img src={servicio.imagen} alt={servicio.titulo} className="card-img" />
            )}
            <h3>{servicio.titulo}</h3>
            <p>{servicio.descripcion}</p>
          </div>
        ))}
      </div>
    </main>
  );
}


// src/pages/Manager/Reportes.jsx
import { descargarReporte } from "../../services/pdfService";

export default function Reportes() {
    const generarPDF = async () => {
        try {
            await descargarReporte();
        } catch (e) {
            alert("Error generando PDF");
        }
    };

    return (
        <div>
            <h1>Reportes</h1>

            <button className="btn" onClick={generarPDF}>
                Descargar Reporte PDF
            </button>
        </div>
    );
}

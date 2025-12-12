// src/services/pdfService.js
import axios from "axios";

const API_URL = "http://localhost:3011/api/reportes/pdf";

export const descargarReporte = async () => {
    const res = await axios.get(API_URL, {
        responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "reporte.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();
};

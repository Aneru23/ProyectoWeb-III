import PDFDocument from 'pdfkit';
import fs from 'fs';

/**
 * Genera un PDF completo con todos los registros de la tabla
 * @param {Array} registros - Array de objetos (cada objeto = fila)
 * @param {string} nombreArchivo - Nombre del archivo PDF
 * @param {string} titulo - Título del PDF
 */
export const generarReporteCompleto = (registros, nombreArchivo, titulo) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 40, size: 'A4' });
            const writeStream = fs.createWriteStream(nombreArchivo);
            doc.pipe(writeStream);

            // Título
            doc.fontSize(20).text('Sistema de Amplificación', { align: 'center' });
            doc.fontSize(16).text(titulo, { align: 'center' });
            doc.moveDown(2);

            if (registros.length === 0) {
                doc.text('No hay registros disponibles', { align: 'center' });
            } else {
                const columnas = Object.keys(registros[0]);
                let y = doc.y;
                const startX = 50;

                // Encabezados
                columnas.forEach((col, i) => {
                    doc.font('Helvetica-Bold').text(col, startX + i * 120, y, { width: 120, continued: i !== columnas.length - 1 });
                });
                y += 20;

                // Filas
                registros.forEach((fila) => {
                    columnas.forEach((col, i) => {
                        const valor = fila[col] != null ? fila[col].toString() : '';
                        doc.font('Helvetica').text(valor, startX + i * 120, y, { width: 120, continued: i !== columnas.length - 1 });
                    });
                    y += 20;

                    if (y > 700) { // salto de página
                        doc.addPage();
                        y = 50;
                    }
                });
            }

            doc.end();
            writeStream.on('finish', () => resolve(nombreArchivo));
        } catch (err) {
            reject(err);
        }
    });
};

import { generarReporteCompleto } from '../utils/pdf.js';
import db from '../config/db.js';

export const reporteClientes = async (req, res) => {
    try {
        const [registros] = await db.query('SELECT * FROM clientes');

        const nombreArchivo = './uploads/reporte_clientes_completo.pdf';
        await generarReporteCompleto(registros, nombreArchivo, 'Reporte Completo de Clientes');

        res.status(200).json({
            success: true,
            mensaje: 'Reporte generado correctamente',
            url: `http://localhost:3011/uploads/reporte_clientes_completo.pdf`
        });

    } catch (error) {
        res.status(500).json({ success: false, mensaje: error.message });
    }
};

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import clienteRoutes from './routes/clienteRoutes.js';
import personalRoutes from './routes/personalRoutes.js';
import servicioRoutes from './routes/servicioRoutes.js';
import equipoRoutes from './routes/equipoRoutes.js';
import reservaRoutes from './routes/reservaRoutes.js';
import paqueteRoutes from './routes/paqueteRoutes.js';
import testimonioRoutes from './routes/testimonio.Routes.js';
import loginRoutes from './routes/loginRoutes.js';
import reporteRoutes from './routes/reporteRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

// Carpetas estáticas para PDFs
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// RUTAS
app.use('/api/clientes', clienteRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/servicios', servicioRoutes);
app.use('/api/equipos', equipoRoutes);
app.use('/api/reservas', reservaRoutes);
app.use('/api/paquetes', paqueteRoutes);
app.use('/api/testimonios', testimonioRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/reporte', reporteRoutes);

const puerto = 3011;
app.listen(puerto, () => {
    console.log(`Servidor corriendo en http://localhost:${puerto}`);
});

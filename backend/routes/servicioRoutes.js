import express from 'express';
import { mostrarServicios, mostrarServicioId, añadirNuevoServicio, modificarServicio, borrarServicio } from '../controllers/servicioController.js';

const router = express.Router();

// Test para confirmar que la ruta funciona
router.get('/test', (req, res) => {
    res.send(' Ruta de servicios funcionando');
});

// CRUD servicios
router.get('/', mostrarServicios);
router.get('/:id', mostrarServicioId);
router.post('/', añadirNuevoServicio);
router.put('/:id', modificarServicio);
router.delete('/:id', borrarServicio);

export default router;

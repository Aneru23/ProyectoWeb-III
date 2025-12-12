import express from 'express';
import { mostrarPaquete, mostrarPaqueteId, añadirNuevoPaquete, modificarPaquete, borrarPaquete } from '../controllers/paqueteController.js';

const router = express.Router();

// Test para confirmar que la ruta funciona
router.get('/test', (req, res) => {
    res.send(' Ruta de paquuete funcionando');
});

// CRUD clientes
router.get('/', mostrarPaquete);
router.get('/:id', mostrarPaqueteId);
router.post('/', añadirNuevoPaquete);
router.put('/:id', modificarPaquete);
router.delete('/:id', borrarPaquete);

export default router;

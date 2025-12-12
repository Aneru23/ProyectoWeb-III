import express from 'express';
import { mostrarReserva, mostrarReservaId, añadirNuevaReserva, modificarReserva, borrarReserva } from '../controllers/reservaController.js';

const router = express.Router();

// Test para confirmar que la ruta funciona
router.get('/test', (req, res) => {
    res.send(' Ruta de reservacion funcionando');
});

// CRUD 
router.get('/', mostrarReserva);
router.get('/:id', mostrarReservaId);
router.post('/', añadirNuevaReserva);
router.put('/:id', modificarReserva);
router.delete('/:id', borrarReserva);

export default router;

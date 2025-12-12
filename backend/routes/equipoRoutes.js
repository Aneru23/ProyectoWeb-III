import express from 'express';
import { mostrarEquipo, mostrarEquipoId, añadirNuevoEquipo, modificarEquipo, borrarEquipo } from '../controllers/equipoController.js';

const router = express.Router();

// Test para confirmar que la ruta funciona
router.get('/test', (req, res) => {
    res.send(' Ruta de equipo funcionando');
});

// CRUD clientes
router.get('/', mostrarEquipo);
router.get('/:id', mostrarEquipoId);
router.post('/', añadirNuevoEquipo);
router.put('/:id', modificarEquipo);
router.delete('/:id', borrarEquipo);

export default router;

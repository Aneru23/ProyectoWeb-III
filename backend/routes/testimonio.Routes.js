import express from 'express';
import { mostrarTestimonio, añadirNuevoTestimonio } from '../controllers/testimovioController.js';

const router = express.Router();

// Test para confirmar que la ruta funciona
router.get('/test', (req, res) => {
    res.send(' Ruta de testimonio funcionando');
});

// CRUD clientes
router.get('/', mostrarTestimonio);
router.post('/', añadirNuevoTestimonio);

export default router;

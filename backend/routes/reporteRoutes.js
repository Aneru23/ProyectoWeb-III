import express from 'express';
import { reporteClientes } from '../controllers/reporteController.js';

const router = express.Router();

router.get('/clientes', reporteClientes);

export default router;

import express from 'express';
import { 
    mostrarPersonal, 
    mostrarPersonalId, 
    añadirPersonal, 
    modificarPersonal, 
    borrarPersonal 
} from '../controllers/personalController.js';

const router = express.Router();

router.get('/', mostrarPersonal);
router.get('/:id', mostrarPersonalId);
router.post('/', añadirPersonal);
router.put('/:id', modificarPersonal);
router.delete('/:id', borrarPersonal);

export default router;

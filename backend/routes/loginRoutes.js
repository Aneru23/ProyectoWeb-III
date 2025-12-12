import express from 'express';
import { registrarse, login } from '../controllers/loginController.js';
import { verificarCaptcha } from '../middleware/captchaMiddleware.js';

const router = express.Router();

// Registro y login con CAPTCHA
router.post('/registro',verificarCaptcha, registrarse);
router.post('/login',verificarCaptcha, login);

export default router;

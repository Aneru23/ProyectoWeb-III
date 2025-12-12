import express from "express";
import {
    registrarUsuario,
    loginUsuario,
    recuperarContraseña,
    resetearContraseña
} from "../controllers/loginController.js";

const router = express.Router();

router.post("/registro", registrarUsuario);
router.post("/login", loginUsuario);
router.post("/recuperar", recuperarContraseña);
router.post("/reset-password", resetearContraseña);

export default router;

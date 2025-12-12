import express from "express";
import {
    mostrarClientes,
    mostrarClientesId,
    añadirNuevoCliente,
    modificarCliente,
    borrarCliente
} from "../controllers/clienteController.js";

const router = express.Router();

// RUTAS DE PERSONAL
router.get("/", mostrarClientes);
router.get("/:id", mostrarClientesId);
router.post("/", añadirNuevoCliente);
router.put("/:id", modificarCliente);
router.delete("/:id", borrarCliente);

export default router;


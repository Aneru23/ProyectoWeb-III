import jwt from 'jsonwebtoken';
import { crearUsuario, obtenerPorEmail, verificarPassword } from '../models/login.js';

// Generar token JWT
const generarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// Evaluar fuerza de contraseña
const evaluarFuerza = (password) => {
  if (password.length < 6) return "débil";
  if (password.match(/(?=.*[0-9])(?=.*[A-Z])/)) return "fuerte";
  return "intermedia";
};

// Registro
export const registrarse = async (req, res) => {
  try {
    const { nombre, correoElectronico, contrasena, confirmContrasena } = req.body;

    if (!nombre || !correoElectronico || !contrasena || !confirmContrasena) {
      return res.status(400).json({ success: false, mensaje: "Completa todos los campos" });
    }

    if (contrasena !== confirmContrasena) {
      return res.status(400).json({ success: false, mensaje: "Las contraseñas no coinciden" });
    }

    const fuerza = evaluarFuerza(contrasena);
    if (fuerza === "débil") {
      return res.status(400).json({ success: false, mensaje: "Contraseña demasiado débil" });
    }

    const usuarioExistente = await obtenerPorEmail(correoElectronico);
    if (usuarioExistente) {
      return res.status(400).json({ success: false, mensaje: "El email ya está registrado" });
    }

    const usuario = await crearUsuario(nombre, correoElectronico, contrasena);
    const token = generarToken(usuario.id);

    res.status(201).json({ success: true, mensaje: "Usuario registrado exitosamente", token, usuario, fuerza });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { correoElectronico, contrasena } = req.body;

    if (!correoElectronico || !contrasena) {
      return res.status(400).json({ success: false, mensaje: "Completa todos los campos" });
    }

    const usuario = await obtenerPorEmail(correoElectronico);
    if (!usuario) {
      return res.status(404).json({ success: false, mensaje: "Email no registrado" });
    }

    const passwordCorrecto = await verificarPassword(contrasena, usuario.CONTRASEÑA);
    if (!passwordCorrecto) {
      return res.status(401).json({ success: false, mensaje: "Contraseña incorrecta" });
    }

    const token = generarToken(usuario.ID_CLIENTE);

    res.json({
      success: true,
      mensaje: "Inicio de sesión exitoso",
      token,
      usuario: {
        id: usuario.ID_CLIENTE,
        nombre: usuario.NOMBRE,
        correo: usuario.CORREO_ELECTRONICO
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: error.message });
  }
};

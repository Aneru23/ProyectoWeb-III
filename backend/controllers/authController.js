import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import axios from "axios";
import db from "../config/db.js";

const JWT_SECRET = "CLAVE_SUPER_SECRETA";  // ponla en .env
/*
// 
const validarCaptcha = async (captchaToken) => {
    const secretKey = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe"; // colócalo en .env
    const url = `https://www.google.com/recaptcha/api/siteverify`;

    const response = await axios.post(url, null, {
        params: {
            secret: secretKey,
            response: captchaToken
        }
    });

    return response.data.success;
};

*/

const validarCaptcha = async (captchaToken) => {
    return true; 
};


export const registrarUsuario = async (req, res) => {
    const { nombre, correo, contraseña, captcha } = req.body;

    try {
        const captchaOK = await validarCaptcha(captcha);
        if (!captchaOK) {
            return res.status(400).json({ error: "Captcha inválido" });
        }

        const [existe] = await db.query(
            "SELECT * FROM clientes WHERE correo = ?",
            [correo]
        );

        if (existe.length > 0) {
            return res.status(400).json({ error: "El correo ya está registrado" });
        }

        let nivel = "débil";
        if (contraseña.length >= 8 && /[A-Z]/.test(contraseña) && /\d/.test(contraseña)) {
            nivel = "fuerte";
        } else if (contraseña.length >= 6) {
            nivel = "intermedio";
        }

        const salt = bcrypt.genSaltSync(10);
        const contraseñaHash = bcrypt.hashSync(contraseña, salt);

        await db.query(
            "INSERT INTO clientes (nombre, correo, contraseña) VALUES (?, ?, ?)",
            [nombre, correo, contraseñaHash]
        );

        return res.json({
            mensaje: "Usuario registrado exitosamente",
            nivelContraseña: nivel
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error en el servidor" });
    }
};



export const loginUsuario = async (req, res) => {
    const { correo, contraseña, captcha } = req.body;

    try {
     
        const captchaOK = await validarCaptcha(captcha);
        if (!captchaOK) {
            return res.status(400).json({ error: "Captcha inválido" });
        }

        
        const [usuario] = await db.query(
            "SELECT * FROM clientes WHERE correo = ? LIMIT 1",
            [correo]
        );

        if (usuario.length === 0) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        const user = usuario[0];

      
        const coincide = bcrypt.compareSync(contraseña, user.contraseña);
        if (!coincide) {
            return res.status(400).json({ error: "Contraseña incorrecta" });
        }

        
        const token = jwt.sign(
            { id_cliente: user.id_cliente, rol: user.rol },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.json({
            mensaje: "Login exitoso",
            token
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error en el servidor" });
    }
};

export const recuperarContraseña = async (req, res) => {
    const { correo } = req.body;

    try {
        const [usuario] = await db.query(
            "SELECT * FROM clientes WHERE correo = ?",
            [correo]
        );

        if (usuario.length === 0) {
            return res.status(404).json({ error: "El correo no está registrado" });
        }

        const tokenReset = jwt.sign(
            { correo },
            JWT_SECRET,
            { expiresIn: "10m" }
        );


        const enlace = `https://tu-app.com/reset-password/${tokenReset}`;

        return res.json({
            mensaje: "Correo enviado para recuperación",
            enlacePrueba: enlace 
        });

    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
};


export const resetearContraseña = async (req, res) => {
    const { token, nuevaContraseña } = req.body;

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        const salt = bcrypt.genSaltSync(10);
        const contraseñaHash = bcrypt.hashSync(nuevaContraseña, salt);

        await db.query(
            "UPDATE clientes SET contraseña = ? WHERE correo = ?",
            [contraseñaHash, decoded.correo]
        );

        res.json({ mensaje: "Contraseña actualizada correctamente" });

    } catch (error) {
        res.status(400).json({ error: "Token inválido o expirado" });
    }
};

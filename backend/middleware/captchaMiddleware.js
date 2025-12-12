import dotenv from 'dotenv';
dotenv.config();

export const verificarCaptcha = async (req, res, next) => {
  const token = req.body.recaptchaToken;
  if (!token) return res.status(400).json({ success: false, mensaje: "CAPTCHA es requerido" });

  const url = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET}&response=${token}`;

  try {
      const response = await fetch(url, { method: 'POST' });
      const data = await response.json();

      if (!data.success) {
          return res.status(400).json({ success: false, mensaje: "CAPTCHA inválido" });
      }

      next(); // CAPTCHA válido
  } catch (error) {
      return res.status(500).json({ success: false, mensaje: "Error verificando CAPTCHA" });
  }
};

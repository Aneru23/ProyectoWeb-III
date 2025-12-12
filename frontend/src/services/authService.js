const API_URL = "http://localhost:3011/api/login";

// Registro
export const registerUser = async (nombre, email, password) => {
  const response = await fetch(`${API_URL}/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre,
      correoElectronico: email,   // coincide con EL backend
      contrasena: password,
      confirmContrasena: password  // para confirmación
    }),
  });
  return await response.json();
};

// Login
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      correoElectronico: email,  // coincide con el backend
      contrasena: password
    }),
  });
  return await response.json();
};

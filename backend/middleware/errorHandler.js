const handleRegistro = async () => {
  if (!nombre) { alert("Debes ingresar tu nombre"); return; }

  const recaptchaToken = await recaptchaRef.current.executeAsync();
  recaptchaRef.current.reset();

  const data = await registerUser(nombre, email, password, recaptchaToken);
  if (!data.success) alert(data.mensaje);
  else { alert("Registro exitoso"); toggle(); }
};

const handleLogin = async () => {
  const recaptchaToken = await recaptchaRef.current.executeAsync();
  recaptchaRef.current.reset();

  const data = await loginUser(email, password, recaptchaToken);
  if (!data.success) alert(data.mensaje);
  else { alert("Inicio de sesión exitoso"); toggle(); }
};

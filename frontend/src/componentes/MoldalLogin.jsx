import React, { useState, useRef } from "react";
import { Button, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input } from "reactstrap";
import { loginUser, registerUser } from "../services/authService";
import ReCAPTCHA from 'react-google-recaptcha';

const ModalLogin = ({ isOpen, toggle }) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const recaptchaRef = useRef(); // <-- Referencia al ReCAPTCHA

  const handleRegistro = async () => {
    const token = recaptchaRef.current.getValue(); // <-- Obtener token
    if (!token) { 
      alert("Captcha es requerido"); 
      return; 
    }

    if (!nombre) { alert("Debes ingresar tu nombre"); return; }
    if (!email || !password) { alert("Completa todos los campos"); return; }

    const data = await registerUser(nombre, email, password, token); // <-- envía token al backend
    if (!data.success) alert(data.mensaje);
    else { alert("Registro exitoso"); toggle(); }
  };

  const handleLogin = async () => {
    const token = recaptchaRef.current.getValue(); // <-- Obtener token
    if (!token) { 
      alert("Captcha es requerido"); 
      return; 
    }

    if (!email || !password) { alert("Completa todos los campos"); return; }

    const data = await loginUser(email, password, token); // <-- envía token al backend
    if (!data.success) alert(data.mensaje);
    else { alert("Inicio de sesión exitoso"); toggle(); }
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Iniciar Sesión / Registrarse</ModalHeader>
      <ModalBody>
        <Form>
          <FormGroup>
            <Label>Nombre (solo para registro)</Label>
            <Input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </FormGroup>
          <FormGroup>
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormGroup>
          <FormGroup>
            <Label>Contraseña</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </FormGroup>

          {/* Aquí va el ReCAPTCHA */}
          <ReCAPTCHA
            sitekey="TU_SITE_KEY"
            ref={recaptchaRef}
          />

          <Button color="primary" className="mt-3 w-100" onClick={handleLogin}>Iniciar Sesión</Button>
          <Button color="secondary" className="mt-3 w-100" onClick={handleRegistro}>Registrarse</Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default ModalLogin;

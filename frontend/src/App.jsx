import { Routes, Route } from "react-router-dom";
import MyNavbar from "./componentes/Navbar";
import Footer from './componentes/Footer';

import AdmiLayout from "./manager/AdmiLayout";
import PersonalManager from "./manager/PersonalManager";
import ClientestesManager from "./manager/ClientesManager";
import PaquetesManager from "./manager/PaquetesManager";
import ReservasManager from "./manager/PaquetesManager";
import ServiciosManager from "./manager/ServiciosManager";
import TestimoniosManager from "./manager/TestimoniosManager";

import Home from './pages/Home';
import Servicios from "./pages/Servicios";
import Reservas from "./pages/Reservas";
import Paquetes from "./pages/Paquetes";
import Testimonios from "./pages/Testimonios";

function App() {
  return (
    <>
      <MyNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/paquetes" element={<Paquetes />} />
        <Route path="/testimonios" element={<Testimonios />} />

        <Route path="/admi" element={<AdmiLayout />}>
        <Route path="personal" element={<PersonalManager />} />
        <Route path="/admi/clientes" element={<ClientestesManager/>} />
        <Route path="/admi/paquetes" element={<PaquetesManager/>} />
        <Route path="/admi/reservas" element={<ReservasManager/>} />
        <Route path="/admi/servicios" element={<ServiciosManager/>} />
        <Route path="/admi/testimonios" element={<TestimoniosManager/>} />


        </Route>
      </Routes>

      <Footer /> 
    </>
  );
}

export default App;

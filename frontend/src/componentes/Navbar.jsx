import React, { useState } from 'react';
import '../Estilos/navbar.css';

import {
  Navbar,
  NavbarBrand,
  NavbarToggler,
  Collapse,
  Nav,
  NavItem,
  Button
} from 'reactstrap';

import ModalLogin from './MoldalLogin';

import { Link } from 'react-router-dom';
import { Headphones } from 'lucide-react';

const MyNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  const [modal, setModal] = useState(false);
  const toggleModal = () => setModal(!modal);

  return (
    <Navbar color="dark" dark expand="md" className="px-4">

      <NavbarBrand tag={Link} to="/" className="d-flex align-items-center">
        <Headphones size={28} className="me-2" />
        Sistema de Amplificación
      </NavbarBrand>

      <NavbarToggler onClick={toggle} />

      <Collapse isOpen={isOpen} navbar>
        <Nav className="ms-auto" navbar>

          <NavItem>
            <Link className="nav-link" to="/">Home</Link>
          </NavItem>

          <NavItem>
            <Link className="nav-link" to="/servicios">Servicios</Link>
          </NavItem>

          <NavItem>
            <Link className="nav-link" to="/reservas">Reserva</Link>
          </NavItem>

          <NavItem>
            <Link className="nav-link" to="/paquetes">Paquetes</Link>
          </NavItem>

          <NavItem>
            <Link className="nav-link" to="/testimonios">Testimonios</Link>
          </NavItem>

         <NavItem>
           <Link className="nav-link" to="/admi/personal">Manager</Link>
        </NavItem>

        <NavItem>
          <Button color="primary" className="ms-2" onClick={toggleModal}>
            Perfil
          </Button>
        </NavItem>
              <ModalLogin isOpen={modal} toggle={toggleModal} />      


        </Nav>
      </Collapse>




    </Navbar>
    
  );
};

export default MyNavbar;

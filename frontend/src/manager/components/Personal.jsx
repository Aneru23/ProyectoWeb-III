import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button } from "reactstrap";
import ModalAgregarPersonal from "./ModalAgregarPersonal";
import ModalEditarPersonal from "./ModalEditarPersonal";
import "../estilos/personalManager.css";

const Personal = () => {
  const [personal, setPersonal] = useState([]);
  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [personalSeleccionado, setPersonalSeleccionado] = useState(null);

  const toggleAgregar = () => setModalAgregar(!modalAgregar);
  const toggleEditar = () => setModalEditar(!modalEditar);

  //     CARGAR PERSONAL
  const cargarPersonal = async () => {
    try {
      const resp = await axios.get("http://localhost:3011/api/admi");
      setPersonal(resp.data);
    } catch (error) {
      console.error("Error cargando personal:", error);
    }
  };

  useEffect(() => {
    cargarPersonal();
  }, []);

  //     ELIMINAR PERSONAL
  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este registro?")) return;

    try {
      await axios.delete(`http://localhost:3011/api/admi/${id}`);
      cargarPersonal();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  //     ABRIR MODAL EDITAR
  const abrirEditar = (p) => {
    setPersonalSeleccionado(p);
    toggleEditar();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gestión del Personal</h2>

      <Button color="success" onClick={toggleAgregar}>
        Añadir Personal
      </Button>

      <Table bordered striped responsive className="mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Rol</th>
            <th>Teléfono</th>
            <th>Fecha Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {personal.map((p) => (
            <tr key={p.ID_PERSONAL}>
              <td>{p.ID_PERSONAL}</td>
              <td>{p.NOMBRE}</td>
              <td>{p.ROL}</td>
              <td>{p.TELEFONO}</td>
              <td>{p.FECHA_REGISTRO?.split("T")[0]}</td>

              <td>
                <Button
                  color="primary"
                  size="sm"
                  className="me-2"
                  onClick={() => abrirEditar(p)}
                >
                  Editar
                </Button>

                <Button
                  color="danger"
                  size="sm"
                  onClick={() => eliminar(p.ID_PERSONAL)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modales */}
      <ModalAgregarPersonal
        isOpen={modalAgregar}
        toggle={toggleAgregar}
        recargar={cargarPersonal}
      />

      <ModalEditarPersonal
        isOpen={modalEditar}
        toggle={toggleEditar}
        data={personalSeleccionado}
        recargar={cargarPersonal}
      />
    </div>
  );
};

export default Personal;
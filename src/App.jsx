import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Inicio from "./paginas/Inicio";
import Inventario from "./paginas/Inventario";
import Carrito from "./paginas/Carrito";
import Contacto from "./paginas/Contacto";
import Registro from "./paginas/Registro";
import Login from "./paginas/Login";

import "./App.css";

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [carrito, setCarrito] = useState([]);
  const [libroSeleccionado, setLibroSeleccionado] = useState(null);
  const [usuario, setUsuario] = useState(null);

  function navegar(destino) {
    setLibroSeleccionado(null);
    setPagina(destino);
  }

  function acceder(datosUsuario) {
    setUsuario(datosUsuario);
    navegar("inicio");
  }

  function cerrarSesion() {
    setUsuario(null);
    navegar("inicio");
    toast.info("Sesión cerrada");
  }

  function consultarLibro(libro) {
    setLibroSeleccionado(libro);
    setPagina("contacto");
  }

  function agregarLibro(libro) {
    if (libro.stock <= 0) return;

    setCarrito(anterior => {
      const existe = anterior.find(
        producto => producto.id === libro.id
      );

      if (existe) {
        return anterior.map(producto =>
          producto.id === libro.id
            ? {
                ...producto,
                cantidad: Math.min(
                  producto.cantidad + 1,
                  producto.stock
                )
              }
            : producto
        );
      }

      return [...anterior, { ...libro, cantidad: 1 }];
    });
  }

  function eliminar(id) {
    setCarrito(anterior =>
      anterior.filter(libro => libro.id !== id)
    );
  }

  function cambiarCantidad(id, cantidad) {
    setCarrito(anterior =>
      anterior.map(libro =>
        libro.id === id
          ? {
              ...libro,
              cantidad: Math.max(
                1, Math.min(cantidad, libro.stock)
              )
            }
          : libro
      )
    );
  }

  return (
    <>
      <main>

        {pagina === "inicio" && (
          <Inicio
            navegar={navegar}
            usuario={usuario}
            cerrarSesion={cerrarSesion}
            carrito={carrito}
          />
        )}

        {pagina === "inventario" && (
          <Inventario
            navegar={navegar}
            agregarAlCarrito={agregarLibro}
            carrito={carrito}
            consultarLibro={consultarLibro}
          />
        )}

        {pagina === "carrito" && (
          <Carrito
            carrito={carrito}
            navegar={navegar}
            eliminar={eliminar}
            cambiarCantidad={cambiarCantidad}
          />
        )}

        {pagina === "contacto" && (
          <Contacto
            navegar={navegar}
            libro={libroSeleccionado}
          />
        )}

        {pagina === "registro" && (
          <Registro navegar={navegar} />
        )}

        {pagina === "login" && (
          <Login
            navegar={navegar}
            acceder={acceder}
          />
        )}

      </main>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
    </>
  );
}

export default App;
import { useState, useEffect } from "react";
import TarjetaLibro from "../componentes/TarjetaLibro";

function Inventario({
  navegar,
  agregarAlCarrito,
  carrito,
  consultarLibro
}) {
  const [libros, setLibros] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}datos/libros.json`)
      .then(respuesta => {
        if (!respuesta.ok) {
          throw new Error("No se pudo cargar el inventario");
        }
        return respuesta.json();
      })
      .then(datos => setLibros(datos))
      .catch(error => setError(error.message));
  }, []);

  const categorias = ["Todas", ...new Set(
    libros.map(libro => libro.categoria)
  )];

  const librosFiltrados = libros.filter(libro => {
    const coincideBusqueda =
      libro.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      libro.autor.toLowerCase().includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "Todas" || libro.categoria === categoria;

    return coincideBusqueda && coincideCategoria;
  });

  return (
    <section className="inventario">

      <button onClick={() => navegar("inicio")}>
        Regresar
      </button>

      <button onClick={() => navegar("carrito")}>
        🛒 Ver carrito ({carrito.reduce(
          (total, libro) => total + libro.cantidad, 0
        )})
      </button>

      <h1>Inventario de libros</h1>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar libro o autor..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />

        <select
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
        >
          {categorias.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {error && <p>{error}</p>}

      <p>{librosFiltrados.length} libros encontrados</p>

      <div className="lista-libros">
        {librosFiltrados.map(libro => (
          <TarjetaLibro
            key={libro.id}
            libro={libro}
            agregarAlCarrito={agregarAlCarrito}
            consultarLibro={consultarLibro}
            cantidadEnCarrito={
              carrito.find(item => item.id === libro.id)?.cantidad ?? 0
            }
          />
        ))}
      </div>

    </section>
  );
}

export default Inventario;
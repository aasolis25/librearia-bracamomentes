import { useState } from "react";

function TarjetaLibro({
  libro,
  agregarAlCarrito,
  cantidadEnCarrito = 0,
  consultarLibro
}) {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [errorImagen, setErrorImagen] = useState(false);

  const disponibles = Math.max(
    0, libro.stock - cantidadEnCarrito
  );

  const portada = libro.imagen?.startsWith("https://")
    ? libro.imagen
    : `${import.meta.env.BASE_URL}${libro.imagen}`;

  return (
    <article className="tarjeta-libro">

      {!errorImagen && libro.imagen ? (
        <img
          src={portada}
          alt={`Portada de ${libro.titulo}`}
          className="portada-libro"
          loading="lazy"
          onError={() => setErrorImagen(true)}
        />
      ) : (
        <div className="portada-provisional">
          {libro.titulo}
        </div>
      )}

      <h2>{libro.titulo}</h2>
      <p>{libro.autor}</p>
      <p>{libro.categoria}</p>
      <h3>${libro.precio} MXN</h3>

      <p>Disponibles: {disponibles}</p>
      <p>En tu carrito: {cantidadEnCarrito}</p>

      <button
        className="boton-agregar"
        disabled={disponibles === 0}
        onClick={() => agregarAlCarrito(libro)}
      >
        {disponibles === 0
          ? "Límite de existencias"
          : "Agregar al carrito"}
      </button>

      <button onClick={() => setMostrarDetalles(!mostrarDetalles)}>
        {mostrarDetalles ? "Ocultar detalles" : "Ver detalles"}
      </button>

      {mostrarDetalles && (
        <div className="detalles-libro">
          <p>Idioma: {libro.idioma}</p>
          <p>Formato: {libro.formato}</p>
          <p>{libro.descripcion}</p>

          <button onClick={() => consultarLibro(libro)}>
            Solicitar información
          </button>
        </div>
      )}

    </article>
  );
}

export default TarjetaLibro;
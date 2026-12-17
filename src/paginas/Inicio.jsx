function Inicio({ navegar, usuario, cerrarSesion, carrito }) {

  const totalLibros = carrito.reduce(
    (total, libro) => total + libro.cantidad, 0
  );

  return (
    <section className="inicio">

      <h1>Librería Bracamontes</h1>
      <p>Descubre tu próxima gran lectura.</p>

      <div className="botones-inicio">

        {!usuario ? (
          <>
            <button onClick={() => navegar("login")}>
              Iniciar sesión
            </button>

            <button onClick={() => navegar("registro")}>
              Registrarse
            </button>
          </>
        ) : (
          <>
            <h2>¡Bienvenido, {usuario.nombre}!</h2>

            <button onClick={() => navegar("inventario")}>
              Ver catalogo de libros
            </button>

            <button onClick={() => navegar("contacto")}>
              Contacto
            </button>

            <button onClick={() => navegar("carrito")}>
              🛒 Carrito ({totalLibros})
            </button>

            <button onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </>
        )}

      </div>

    </section>
  );
}

export default Inicio;
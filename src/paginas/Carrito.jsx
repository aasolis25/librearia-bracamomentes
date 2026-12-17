function Carrito({ carrito, navegar, eliminar, cambiarCantidad }) {
  const total = carrito.reduce(
    (suma, libro) => suma + libro.precio * libro.cantidad,
    0
  );

  return (
    <section className="carrito">
      <button onClick={() => navegar("inventario")}>
        Seguir comprando
      </button>

      <h1>Carrito de compras</h1>

      {carrito.length === 0 && (
        <p>Tu carrito está vacío.</p>
      )}

      {carrito.map(libro => (
        <div className="producto-carrito" key={libro.id}>
          <h2>{libro.titulo}</h2>
          <p>Precio: ${libro.precio} MXN</p>

          <div className="cantidad-carrito">
            <button
              disabled={libro.cantidad <= 1}
              onClick={() => cambiarCantidad(
                libro.id, libro.cantidad - 1
              )}
            >
              -
            </button>

            <span>{libro.cantidad}</span>

            <button
              disabled={libro.cantidad >= libro.stock}
              onClick={() => cambiarCantidad(
                libro.id, libro.cantidad + 1
              )}
            >
              +
            </button>
          </div>

          <p>Subtotal: ${libro.precio * libro.cantidad} MXN</p>

          <button onClick={() => eliminar(libro.id)}>
            Eliminar
          </button>
        </div>
      ))}

      <h2>Total: ${total} MXN</h2>
    </section>
  );
}

export default Carrito;
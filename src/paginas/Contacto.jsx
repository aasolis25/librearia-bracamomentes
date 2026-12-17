import { toast } from "react-toastify";

function Contacto({ navegar, libro }) {
  function enviarMensaje(evento) {
    evento.preventDefault();

    const formulario = new FormData(evento.currentTarget);

    const solicitud = {
      nombre: formulario.get("nombre").trim(),
      email: formulario.get("email").trim(),
      mensaje: formulario.get("mensaje").trim()
    };

    if (!solicitud.nombre || !solicitud.email || !solicitud.mensaje) {
      toast.error("Completa todos los campos");
      return;
    }

    try {
      const solicitudes = JSON.parse(
        localStorage.getItem("solicitudes") || "[]"
      );

      solicitudes.push(solicitud);

      localStorage.setItem(
        "solicitudes",
        JSON.stringify(solicitudes)
      );

      toast.success("Solicitud registrada correctamente");
      evento.currentTarget.reset();
    } catch {
      toast.error("No se pudo registrar la solicitud");
    }
  }

  return (
    <section className="contacto">

      <h1>Contáctanos</h1>

      <form onSubmit={enviarMensaje}>

        <label>Nombre completo</label>
        <input
          type="text"
          name="nombre"
          placeholder="Escribe tu nombre"
          required
        />

        <label>Correo electrónico</label>
        <input
          type="email"
          name="email"
          placeholder="correo@ejemplo.com"
          required
        />

        <label>Mensaje</label>
        <textarea
          name="mensaje"
          rows="5"
          defaultValue={
            libro
              ? `Hola, quisiera más información sobre ${libro.titulo}.`
              : ""
          }
          required
        />

        <button type="submit">
          Enviar mensaje
        </button>

      </form>

      <button onClick={() => navegar(libro ? "inventario" : "inicio")}>
        Regresar
      </button>

    </section>
  );
}

export default Contacto;
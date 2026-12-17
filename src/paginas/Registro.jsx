import { useState } from "react";
import { toast } from "react-toastify";
import { registrarUsuario } from "../servicios/baseDatos";

function Registro({ navegar }) {
  const [cargando, setCargando] = useState(false);

  async function registrar(evento) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);

    const nombre = datos.get("nombre").trim();
    const email = datos.get("email").trim();
    const password = datos.get("password");
    const confirmar = datos.get("confirmar");

    if (!nombre || !email || !password || !confirmar) {
      toast.error("Completa todos los campos");
      return;
    }

    if (password !== confirmar) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    setCargando(true);

    try {
      await registrarUsuario(nombre, email, password);

      toast.success("Registro exitoso");
      navegar("login");

    } catch (error) {
      toast.error(
        error?.name === "ConstraintError"
          ? "El correo ya está registrado"
          : "No se pudo registrar el usuario"
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="contacto">

      <h1>Crear cuenta</h1>

      <form onSubmit={registrar}>

        <label>Nombre completo</label>
        <input type="text" name="nombre" required />

        <label>Correo electrónico</label>
        <input type="email" name="email" required />

        <label>Contraseña</label>
        <input
          type="password"
          name="password"
          minLength={8}
          required
        />

        <label>Confirmar contraseña</label>
        <input
          type="password"
          name="confirmar"
          required
        />

        <button type="submit" disabled={cargando}>
          {cargando ? "Registrando..." : "Registrarse"}
        </button>

      </form>

      <button onClick={() => navegar("login")}>
        Ya tengo una cuenta
      </button>

      <button onClick={() => navegar("inicio")}>
        Regresar
      </button>

    </section>
  );
}

export default Registro;
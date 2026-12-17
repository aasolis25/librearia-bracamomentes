import { useState } from "react";
import { toast } from "react-toastify";
import { iniciarSesion } from "../servicios/baseDatos";

function Login({ navegar, acceder }) {
  const [cargando, setCargando] = useState(false);

  async function ingresar(evento) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);

    const email = datos.get("email");
    const password = datos.get("password");

    setCargando(true);

    try {
      const usuario = await iniciarSesion(email, password);

      if (!usuario) {
        toast.error("Correo o contraseña incorrectos");
        return;
      }

      toast.success(`Bienvenido, ${usuario.nombre}`);
      acceder(usuario);

    } catch {
      toast.error("Error al iniciar sesión");

    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="contacto">

      <h1>Iniciar sesión</h1>

      <form onSubmit={ingresar}>

        <label>Correo electrónico</label>
        <input
          type="email"
          name="email"
          placeholder="correo@ejemplo.com"
          required
        />

        <label>Contraseña</label>
        <input
          type="password"
          name="password"
          placeholder="Escribe tu contraseña"
          required
        />

        <button type="submit" disabled={cargando}>
          {cargando ? "Ingresando..." : "Iniciar sesión"}
        </button>

      </form>

      <button onClick={() => navegar("registro")}>
        Crear una cuenta
      </button>

      <button onClick={() => navegar("inicio")}>
        Regresar
      </button>

    </section>
  );
}

export default Login;
function abrirBD() {
  return new Promise((resolve, reject) => {
    const peticion = indexedDB.open("LibreriaBracamontes", 1);

    peticion.onupgradeneeded = () => {
      const bd = peticion.result;

      if (!bd.objectStoreNames.contains("usuarios")) {
        bd.createObjectStore("usuarios", {
          keyPath: "email"
        });
      }
    };

    peticion.onsuccess = () => resolve(peticion.result);
    peticion.onerror = () => reject(peticion.error);
  });
}

async function generarHash(password, sal) {
  const clave = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const resultado = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: sal,
      iterations: 600000,
      hash: "SHA-256"
    },
    clave,
    256
  );

  return Array.from(new Uint8Array(resultado))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function registrarUsuario(nombre, email, password) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const hash = await generarHash(password, sal);

  const bd = await abrirBD();

  return new Promise((resolve, reject) => {
    const transaccion = bd.transaction("usuarios", "readwrite");

    transaccion.objectStore("usuarios").add({
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      sal: Array.from(sal),
      password: hash
    });

    transaccion.oncomplete = () => {
      bd.close();
      resolve(true);
    };

    transaccion.onabort = () => {
      bd.close();
      reject(transaccion.error);
    };
  });
}

export async function iniciarSesion(email, password) {
  const bd = await abrirBD();

  const usuario = await new Promise((resolve, reject) => {
    const transaccion = bd.transaction("usuarios", "readonly");

    const peticion = transaccion.objectStore("usuarios")
      .get(email.trim().toLowerCase());

    peticion.onsuccess = () => resolve(peticion.result);
    peticion.onerror = () => reject(peticion.error);

    transaccion.oncomplete = () => bd.close();
    transaccion.onabort = () => bd.close();
  });

  if (!usuario) return null;

  const hash = await generarHash(
    password,
    new Uint8Array(usuario.sal)
  );

  if (usuario.password !== hash) return null;

  return {
    nombre: usuario.nombre,
    email: usuario.email
  };
}
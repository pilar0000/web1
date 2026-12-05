import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registroSchema } from "./schemas/registroSchema.js";

import "./App.css";

function App() {

  // Estado para mostrar el mensaje de éxito.
  const [mensaje, setMensaje] = useState("");

  // Conectamos React Hook Form con Zod.
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({

    resolver: zodResolver(registroSchema),

    defaultValues: {
      nombre: "",
      email: "",
      edad: "",
      password: "",
      confirmarPassword: ""
    }

  });

  // Solo se ejecuta si los datos son válidos.
  function registrarUsuario(datos) {

    setMensaje(
      `¡Registro completado correctamente, ${datos.nombre}!`
    );

    reset();

  }

  return (

    <main>

      <h1>Crear cuenta</h1>

      <form
        onSubmit={handleSubmit(
          registrarUsuario,
          () => setMensaje("")
        )}
        noValidate
      >

        <label htmlFor="nombre">Nombre</label>

        <input
          id="nombre"
          type="text"
          placeholder="Tu nombre"
          {...register("nombre")}
        />

        {errors.nombre && (
          <p className="error">
            {errors.nombre.message}
          </p>
        )}


        <label htmlFor="email">Correo electrónico</label>

        <input
          id="email"
          type="email"
          placeholder="ejemplo@gmail.com"
          {...register("email")}
        />

        {errors.email && (
          <p className="error">
            {errors.email.message}
          </p>
        )}


        <label htmlFor="edad">Edad</label>

        <input
          id="edad"
          type="number"
          placeholder="Tu edad"
          {...register("edad")}
        />

        {errors.edad && (
          <p className="error">
            {errors.edad.message}
          </p>
        )}


        <label htmlFor="password">Contraseña</label>

        <input
          id="password"
          type="password"
          placeholder="Tu contraseña"
          {...register("password")}
        />

        {errors.password && (
          <p className="error">
            {errors.password.message}
          </p>
        )}


        <label htmlFor="confirmarPassword">
          Confirmar contraseña
        </label>

        <input
          id="confirmarPassword"
          type="password"
          placeholder="Repite tu contraseña"
          {...register("confirmarPassword")}
        />

        {errors.confirmarPassword && (
          <p className="error">
            {errors.confirmarPassword.message}
          </p>
        )}


        <button type="submit">
          Registrarme
        </button>

      </form>


      {/* Mensaje de registro correcto */}

      {mensaje && (
        <p className="exito">
          {mensaje}
        </p>
      )}

    </main>

  );
}

export default App;
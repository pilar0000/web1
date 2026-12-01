import { useForm } from "react-hook-form";
import "./App.css";

function App() {

  // Inicializamos React Hook Form.
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  // Simulamos el envío del formulario.
  async function iniciarSesion(datos) {

    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    alert("Sesión iniciada: " + datos.email);

  }

  return (

    <main>

      <h1>Iniciar sesión</h1>

      <form
        onSubmit={handleSubmit(iniciarSesion)}
        noValidate
      >

        <label htmlFor="email">
          Correo electrónico
        </label>

        <input
          id="email"
          type="email"
          placeholder="ejemplo@gmail.com"
          autoComplete="email"

          {...register("email", {
            required: "El correo es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Introduce un correo válido"
            }
          })}
        />

        {/* Error del correo electrónico */}
        {errors.email && (
          <p className="error" role="alert">
            {errors.email.message}
          </p>
        )}


        <label htmlFor="password">
          Contraseña
        </label>

        <input
          id="password"
          type="password"
          placeholder="Tu contraseña"
          autoComplete="current-password"

          {...register("password", {
            required: "La contraseña es obligatoria",
            minLength: {
              value: 6,
              message: "Introduce al menos 6 caracteres"
            }
          })}
        />

        {/* Error de la contraseña */}
        {errors.password && (
          <p className="error" role="alert">
            {errors.password.message}
          </p>
        )}


        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Iniciando sesión..."
            : "Iniciar sesión"}
        </button>

      </form>

    </main>

  );
}

export default App;
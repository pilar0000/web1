import { z } from "zod";

// Definimos las reglas de validación del formulario.

export const registroSchema = z.object({

  nombre: z.string()
    .trim()
    .min(2, "Introduce al menos 2 caracteres"),

  email: z.email("Introduce un correo válido"),

  edad: z.coerce.number()
    .int("Introduce una edad entera")
    .min(19, "Debes ser mayor de 18 años"),

  password: z.string()
    .min(6, "Introduce al menos 6 caracteres"),

  confirmarPassword: z.string()
    .min(1, "Confirma tu contraseña")

})

// Comprobamos que las contraseñas coinciden.

.refine((datos) => datos.password === datos.confirmarPassword, {

  message: "Las contraseñas no coinciden",

  path: ["confirmarPassword"]

});
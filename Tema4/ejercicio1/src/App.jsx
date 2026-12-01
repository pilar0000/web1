import { useState } from "react";
import "./App.css";

function App() {

  // Estado que almacena el texto introducido.
  const [texto, setTexto] = useState("");

  return (

    <main>

      <h1>Ejercicio 1 - Input controlado</h1>

      <label htmlFor="texto">
        Escribe un texto:
      </label>

      {/* Input controlado mediante useState */}
      <input
        id="texto"
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe aquí..."
      />

      {/* Número de caracteres escritos */}
      <p>Número de caracteres: {texto.length}</p>

      {/* Convertimos el texto a mayúsculas */}
      <p>Mayúsculas: {texto.toUpperCase()}</p>

    </main>

  );
}

export default App;
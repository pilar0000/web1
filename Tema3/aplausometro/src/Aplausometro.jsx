import { useState } from "react";

export function Aplausometro() {

  //guardar el numero de aplausos
  const [contador, setContador] = useState(0);

  //mensaje segun el contador
  let mensaje;

  if (contador < 5) {
    mensaje = "Tímido...";
  } else if (contador < 15) {
    mensaje = "¡Se anima la sala!";
  } else {
    mensaje = "¡OVACIÓN TOTAL! 🎉";
  }

  //sumar un aplauso
  function aplaudir() {
    setContador(contador + 1);
  }

  //volver al estado inicial
  function reiniciar() {
    setContador(0);
  }

  return (
    <section>

      <h1>👏 Aplausómetro 👏</h1>

      <h2>{contador} aplausos</h2>

      <p>{mensaje}</p>

      <button onClick={aplaudir}>
        👏 Aplaudir
      </button>

      <button onClick={reiniciar}>
        Reiniciar
      </button>

    </section>
  );
}
export function Resultado({ puntos, total, reiniciar }) {

  const porcentaje = Math.round((puntos / total) * 100);

  let mensaje = "";

  if (porcentaje === 100) {
    mensaje = "🏆 ¡Eres un auténtico maestro de la magia!";
  } else if (porcentaje >= 50) {
    mensaje = "✨ ¡Buen trabajo, aprendiz de magia!";
  } else {
    mensaje = "🧹 Necesitas seguir practicando tus hechizos...";
  }

  return (
    <section>

      <h2>🔮 Resultado final 🔮</h2>

      <p>
        Has acertado {puntos} de {total} preguntas.
      </p>

      <p>
        Puntuación: {porcentaje}%
      </p>

      <p>
        {mensaje}
      </p>

      <button onClick={reiniciar}>
        ✨ JUGAR OTRA VEZ ✨
      </button>

    </section>
  );
}
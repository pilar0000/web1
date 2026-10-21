export function Quiz({ pregunta, responder, seleccion }) {

  return (
    <section>

      <h2>{pregunta.texto}</h2>

      <div>
        {pregunta.opciones.map((opcion, indice) => {

          let clase = "";

          if (seleccion !== null) {

            if (indice === pregunta.correcta) {
              clase = "correcta";
            }

            if (
              indice === seleccion &&
              indice !== pregunta.correcta
            ) {
              clase = "incorrecta";
            }
          }

          return (
            <button
              key={opcion}
              className={clase}
              onClick={() => responder(indice)}
              disabled={seleccion !== null}
            >
              {opcion}
            </button>
          );

        })}
      </div>

    </section>
  );
}
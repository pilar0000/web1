import { useState } from "react";
import { PREGUNTAS } from "./preguntas";
import { Quiz } from "./Quiz";
import { Resultado } from "./Resultado";
import "./style.css";

function App() {

  // Pregunta que estamos mostrando
  const [indice, setIndice] = useState(0);

  // Número de respuestas correctas
  const [puntos, setPuntos] = useState(0);

  // Respuesta que ha seleccionado el usuario
  const [seleccion, setSeleccion] = useState(null);


  // Función que se ejecuta cuando elegimos una respuesta
  function responder(indiceRespuesta) {

    // Guardamos la respuesta seleccionada
    setSeleccion(indiceRespuesta);

    // Comprobamos si es correcta
    if (indiceRespuesta === PREGUNTAS[indice].correcta) {
      setPuntos(puntos + 1);
    }

    // Esperamos 0,8 segundos para ver el color
    // antes de pasar a la siguiente pregunta
    setTimeout(() => {

      setIndice(indice + 1);

      // Borramos la selección para la siguiente pregunta
      setSeleccion(null);

    }, 800);
  }


  // Reiniciar el trivial
  function reiniciar() {

    setIndice(0);
    setPuntos(0);
    setSeleccion(null);

  }


  return (

    <main>

      <h1>✨ Trivial de la Academia 🧙‍♀️</h1>

      <p className="subtitulo">
        🔮 Demuestra tus conocimientos 🔮
      </p>


      {indice < PREGUNTAS.length ? (

        <>

          <p className="progreso">
            Pregunta {indice + 1} de {PREGUNTAS.length}
          </p>

          <div className="barra">
            <div
                className="barra-progreso"
                style={{
                width: `${((indice + 1) / PREGUNTAS.length) * 100}%`
                }}
            ></div>
            </div>

          <p className="puntuacion">
            ⭐ Puntos: {puntos}
          </p>

          <Quiz
            pregunta={PREGUNTAS[indice]}
            responder={responder}
            seleccion={seleccion}
          />

        </>

      ) : (

        <Resultado
          puntos={puntos}
          total={PREGUNTAS.length}
          reiniciar={reiniciar}
        />

      )}

    </main>

  );
}

export default App;
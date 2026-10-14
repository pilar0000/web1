import { FichaTripulante } from "./FichaTripulante";

function App() {
  return (
    <main>
      <h1>Tripulación de la nave</h1>

      <FichaTripulante
        nombre="Laura"
        rol="Capitana"
        especie="humana"
      />

      <FichaTripulante
        nombre="Zorg"
        rol="Ingeniero"
        especie="alienígena"
      />

      <FichaTripulante
        nombre="K-2"
        rol="Piloto"
        especie="robot"
      />

      <FichaTripulante
        nombre="Carlos"
        rol="Médico"
      />
    </main>
  );
}

export default App;
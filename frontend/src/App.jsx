import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [apartamentos, setApartamentos] = useState([]);

  const [numero, setNumero] = useState("");
  const [torre, setTorre] = useState("");
  const [estado, setEstado] = useState("Ocupado");

  const cargarApartamentos = async () => {
    try {
      const respuesta = await axios.get(
        "http://localhost:3000/api/apartamentos"
      );

      setApartamentos(respuesta.data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarApartamentos();
  }, []);

  const guardarApartamento = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:3000/api/apartamentos",
        {
          Numero: numero,
          Torre: torre,
          Estado: estado,
        }
      );

      setNumero("");
      setTorre("");
      setEstado("Ocupado");

      await cargarApartamentos();

      alert("Apartamento guardado correctamente");

    } catch (error) {

      console.error(error);

      alert("Error al guardar apartamento");
    }
  };

  
        const eliminarApartamento = async (id) => {

  try {

    await axios.delete(
      `http://localhost:3000/api/apartamentos/${id}`
    );

    await cargarApartamentos();

    alert("Apartamento eliminado correctamente");

  } catch (error) {

    console.error(error);

    alert("Error al eliminar apartamento");

  }

};

  return (
    <div style={{ padding: "20px" }}>

      <h1>Apartamentos Colibrí</h1>

      <form onSubmit={guardarApartamento}>

        <input
          type="text"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        {" "}

        <input
          type="text"
          placeholder="Torre"
          value={torre}
          onChange={(e) => setTorre(e.target.value)}
        />

        {" "}

        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        >
          <option>Ocupado</option>
          <option>Libre</option>
        </select>

        {" "}

        <button type="submit">
          Guardar
        </button>

      </form>

      <br />

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Número</th>
            <th>Torre</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {apartamentos.map((apartamento) => (
            <tr key={apartamento.ID}>
              <td>{apartamento.ID}</td>
              <td>{apartamento.Numero}</td>
              <td>{apartamento.Torre}</td>
              <td>{apartamento.Estado}</td>
              <td>
                <button onClick={() => eliminarApartamento(apartamento.ID)}>Eliminar</button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;
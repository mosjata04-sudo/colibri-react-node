import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [apartamentos, setApartamentos] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/apartamentos")
      .then((respuesta) => {
        setApartamentos(respuesta.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Apartamentos Colibrí</h1>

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
          </tr>
        </thead>

        <tbody>
          {apartamentos.map((apartamento) => (
            <tr key={apartamento.ID}>
              <td>{String(apartamento.ID)}</td>
              <td>{String(apartamento.Numero)}</td>
              <td>{String(apartamento.Torre)}</td>
              <td>{String(apartamento.Estado)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
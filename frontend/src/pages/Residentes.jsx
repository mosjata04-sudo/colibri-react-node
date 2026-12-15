import { useEffect, useState } from "react";
import axios from "axios";

function Residentes() {
    const [residentes, setResidentes] = useState([]);
    const cargarResidentes = async () =>{
        try {
            const respuesta = await axios.get(
                "http://localhost:3000/api/residentes"
            );
            setResidentes(respuesta.data);
        } catch (error) {
            console.error (error);
        }
    };
    useEffect(() => {
        cargarResidentes();
    }, []);
    return(
        <div>
            <h1>Residentes</h1>
            <table
            border="1"
            cellPadding="10"
            style={{borderCollapse: "collapse"}}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Telefono</th>
                        <th>Apartamento</th>
                    </tr>
                </thead>
                <tbody>
                    {residentes.map((residente) =>(
                        <tr key={residente.ID}>
                            <td>{residente.ID}</td>
                            <td>{residente.Nombre}</td>
                            <td>{residente.Email}</td>
                            <td>{residente.Telefono}</td>
                            <td>{residente.Apartamento}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Residentes;
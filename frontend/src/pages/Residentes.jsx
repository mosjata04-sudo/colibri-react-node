import { useEffect, useState } from "react";
import axios from "axios";

function Residentes() {
    const [residentes, setResidentes] = useState([]);
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");
    const [apartamento, setApartamento] = useState("");

    //LISTAR RESIDENTES
    const cargarResidentes = async () =>{
        try {
            const respuesta = await axios.get(
                "http://localhost:3000/api/residentes"
            );
            setResidentes(respuesta.data);
        } catch (error) {
            console.error ("Error al cargar residentes:", error);
        }
    };
    useEffect(() => {
        cargarResidentes();
    }, []);

    //GUARDAR RESIDENTES
    const guardarResidente = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:3000/api/residentes", 
                { Nombre: nombre,
                  Email: email,
                  Telefono: telefono,
                  Apartamento_ID: Number(apartamento)
        }
    );

    alert("Residente registrado correctamente");
    setNombre("");
    setEmail("");
    setTelefono("");
    setApartamento("");

    await cargarResidentes();
        } catch (error) {
            console.error(error);

            alert(error.responde?.data?.error || "Error al guardar residente");
        }
    };

    const eliminarResidente = async (id) =>{
        const confirmar = window.confirm("¿Esta seguro que desea eliminar este residente?");
        if (!confirmar) { return;
        }
        try {
            await axios.delete("http://localhost:3000/api/residentes/" + id);
            alert("Residente eliminado correctamente");
            await cargarResidentes();
        }
        catch (error) {
            console.error(error);
            alert(error.response?.data?.error || "Error al eliminar residente");
        }
    };

    return(
        <div style ={{ padding: "20px" }}>
            <h1>Administracion de Residentes</h1>
            <h2>Registrar residentes</h2>
            <form onSubmit= {guardarResidente}>
                <input type="text"
                placeholder="Nombre" value={nombre} onChange={(e) =>
                    setNombre(e.target.value)} required/>
                    {""}

                    <input type="email"
                    placeholder="Correo electronico" value={email} onChange={(e) => 
                    setEmail(e.target.value)}required/>
                    {""}

                    <input type="text"
                    placeholder="Telefono" value={telefono} onChange={(e) =>
                        setTelefono(e.target.value)}required/>
                        {""}

                        <input type="number"
                        placeholder="IDApartamento" value={apartamento} onChange={(e) => 
                            setApartamento(e.target.value)} min="1" required/>
                            {""}

                            <button type="submit">Guardar residente</button>
            </form>
            <br />
            <h2>Listado de residentes</h2>
                            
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
                        <th>Acciones</th>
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
                            <td>
                                <button type="button"
                                onClick={() => eliminarResidente(residente.ID)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Residentes;
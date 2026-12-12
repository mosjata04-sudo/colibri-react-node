import { Link } from "react-router-dom";
function Menu() {
    return (
        <div style={{marginBottom: "20px" }}>
        <Link to="/">Dashboard</Link>
        {" | "}
        <Link to="/apartamentos">Apartamentos</Link>
        {" | "}
        <Link to="/propietarios">Propietarios</Link>
        {" | "}
        <Link to="/residentes">Residentes</Link>
        </div>
    );
}

export default Menu;
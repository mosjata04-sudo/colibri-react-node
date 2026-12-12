import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import Dashboard from "./pages/Dashboard";
import Apartamentos from "./pages/Apartamentos";
import Propietarios from "./pages/Propietarios";
import Residentes from "./pages/Residentes";

function App() {
  return (
    <BrowserRouter>
    <Menu />
    <Routes>
      <Route path="/" element= {<Dashboard />}/>
      <Route path="/apartamentos" element= {<Apartamentos />}/>
      <Route path="/propietarios" element= {<Propietarios />}/>
      <Route path="/Residentes" element= {<Residentes />}/>
      </Routes>
      </BrowserRouter>
  );
}

export default App;
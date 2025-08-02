import { Routes, Route, Link } from "react-router-dom";
import PaginaInicio from "./PaginaInicio.jsx";
import PaginaContacto from "./PaginaContacto.jsx";
import OtraPagina from "./OtraPagina.jsx";

function App() {
  return (
    <div>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Inicio
        </Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/" style={{ marginRight: "10px" }}> </Link>
        <Link to="/paginaMao">OtraPagina</Link>
      </nav>

      <Routes>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/contacto" element={<PaginaContacto />} />
        <Route path="/paginaMao" element={<OtraPagina />} />
      </Routes>
    </div>
  );
}
export default App;

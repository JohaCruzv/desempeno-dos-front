import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="urban-gradient text-white p-4 flex justify-between">
      <h1>URBAN THREADS</h1>

      <div className="space-x-4">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/contacto">Contacto</Link>
      </div>
    </nav>
  );
}

export default Header;
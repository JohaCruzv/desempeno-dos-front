import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <h1>Logo</h1>

      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
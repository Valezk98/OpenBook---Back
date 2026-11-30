import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header>
      <nav>
        <Link to="/">Booktrack</Link>
        <Link to="/">Inicio</Link>

        {!user ? (
          <>
            <Link to="/Login">Ingresar</Link>
            <Link to="/Register">Registrarse</Link>
          </>
        ) : (
          <>
            <Link to="/profile">{user.name}</Link>
            <Link to="/Library">Mi biblioteca</Link>
            <button onClick={logout}>
              Cerrar sesión
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

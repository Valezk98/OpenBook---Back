import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const isHome = location.pathname === "/"

  return (
    <header className={`site-header ${isHome ? "site-header---overlay": "site-header--solid"}`}>
      <nav className="site-nav">
        <Link to="/" className="site-brand">Booktrack</Link>

        <div className="site-nav__links">
          <Link to="/" className="site-nav__link">Inicio</Link>
          {!user ? (
            <>
              <Link to="/login" className="site-nav__link">Ingresar</Link>
              <Link to="/register" className="site-nav__register">Registrarse</Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="site-nav__link">{user.name}</Link>
              <Link to="/library" className="site-nav__link">Mi biblioteca</Link>
              <button onClick={logout} className="site-nav__logout">
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

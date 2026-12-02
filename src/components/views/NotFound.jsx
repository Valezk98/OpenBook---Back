import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <main className="notfound-page">
            <div className="notfound-container">
                <p className="notfound-eyebrow">PÁGINA NO ENCONTRADA</p>
                <h1 className="notfound-code">404</h1>
                <p className="notfound-text">
                    La página que buscas no existe o fue movida.
                </p>
                <Link to="/" className="notfound-link">
                    Volver al inicio
                </Link>
            </div>
        </main>
    );
}

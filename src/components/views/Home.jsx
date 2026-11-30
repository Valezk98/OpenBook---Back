import apiCon from "../../api/APIcon";
import { useState } from "react";
import BookCard from "../BookCard";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import addBook from "../../api/books";

export default function Home(){

    const {user, token} = useContext(AuthContext)

    //guarda el texto que el user escribe en el input
    const [search, setSearch] = useState("")
    //guarda los resultados que vienen de la api
    const [books, setBooks] = useState([])    
    //loading indica si está esperando una respuesta de la api
    const [loading, setLoading] = useState(false)
    //guarda un mensaje cuando hay un error
    const [error, setError] = useState("")
    //estee se asegura de que el user si ejecutó la busqueda
    const [hasSearched, setHasSearched] = useState(false)
    const [message, setMessage] = useState("")

    const handleAddBook = async (book) =>{

        ;

        if(!user){
            setMessage("Inicia sesión para agregar libros.")
            return; 
        }

        try {
            const response = await addBook(book, token);
            setMessage(response.message);
            
        } catch (error) {
            if(error.response.status === 409){
                setMessage("Este libro ya está en tu biblioteca")
            } else {
                setMessage("No se pudo agregar")
            }
            
        }
    }

    

    const handleSearch = async (event) => {
        event.preventDefault()
        
        if(!search.trim()) return;

        setLoading(true)
        setError("")

        try {
            const results = await apiCon(search)

            setBooks(results)
            setHasSearched(true)
        } catch (error) {
            console.error(error)
            setError("No se han podido obtener los datos, intenta nuevamente")
        } finally{
            setLoading(false)
        }

    }

    return(
        <main className="home-page">
            {/* HERO */}

            <section className="home-hero">

                <div className="home-hero__overlay"></div>

                <div className="home-hero__content">

                    <span className="home-hero__eyebrow">
                        TU BIBLIOTECA PERSONAL
                    </span>

                    <h1 className="home-hero__title">
                        BookTrack
                    </h1>

                    <p className="home-hero__subtitle">
                        Cada libro, una historia.
                        Cada lector, un mundo.
                    </p>

                <form onSubmit={handleSearch} className="home-search">
                    <input 
                    className="home-search__input"
                    type="text"
                    aria-label="Buscar libros"
                    placeholder="Busca un libro" 
                    value={search}
                    onChange={
                        (event)=>{
                            setSearch(event.target.value);
                            setHasSearched(false);
                        }}
                    />

                    <button className="btn-primary home-search__button" type="submit" disabled={loading}>
                    {loading ? "Buscando..." : "Buscar"}
                    </button>
                </form>

                <p className="home-hero__hint">
                        DESCUBRÍ TU PRÓXIMA LECTURA
                    </p>

                </div>

                {hasSearched && 
                    <a
                        href="#home-results"
                        className="home-hero__scroll animate-pulse"
                    >
                        Explora
                        <span>↓</span>
                    </a>
                }

            </section>


            {/* RESULTADOS */}

            {hasSearched && 
                <section
                id="home-results"
                className="home-results-section"
            >

                <div className="home-container">

                    {message && (
                        <p className="home-feedback" role="status">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p
                            className="home-feedback home-feedback--error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    {loading && (
                        <p className="home-empty">
                            Buscando libros...
                        </p>
                    )}

                    {hasSearched && !loading && books.length === 0 && !error && (
                        <p className="home-empty">
                            No se encontraron resultados.
                        </p>
                    )}

                    {books.length > 0 && (
                        <>

                            <h2 className="home-results__title">
                                Resultados de búsqueda
                                <span> ({books.length})</span>
                            </h2>

                            <div className="book-grid">

                                {books.map((book) => (
                                    <div
                                        key={book.key}
                                        className="book-grid__item"
                                    >
                                        <BookCard
                                            book={book}
                                            onAddBook={handleAddBook}
                                        />
                                    </div>
                                ))}

                            </div>

                        </>
                    )}

                </div>

            </section>
                
            }

        </main>
    );
}
import apiCon from "../../api/APIcon";
import { useState } from "react";
import BookCard from "../BookCard";

export default function Home(){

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

    const handleSearch = async (event) => {
        event.preventDefault()
        
        if(!search.trim) return;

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
        <main>
            <h1> Booktrack </h1>
        
            <p>Buscá libros y organiza tu catalogo personal</p>

            <form onSubmit={handleSearch}>
                <input 
                type="text" 
                placeholder="Busca un libro" 
                value={search}
                onChange={
                    (event)=>{
                        setSearch(event.target.value);
                        setHasSearched(false);
                    }}
                 />

                <button type="submit" disabled={loading}>
                {loading ? "Buscando..." : "Buscar"}
                </button>
            </form>

            {error && <p>{error}</p>}

            <section>
                {books.map(book => (
                    <article>
                        <BookCard key={book.key} book={book}></BookCard>
                    </article>
                ))}

                {/*si se ejecutó la busqueda, no hay libros, no se espera respuesta de OL
                y no ocurrió ningun error salta este mensaje*/}
                {hasSearched && !loading && books.length === 0  && !error && (
                    <p>No se encontraron resultados</p>
                )}
            </section>
        </main>
    )
}
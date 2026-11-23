import apiCon from "../../api/APIcon"
import { useState } from "react"

export default function Home(){

    const [search, setSearch] = useState("")
    const [books, setBooks] = useState([])    
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSearch = async (event) => {
        event.preventDefault()
        
        if(!search.trim) return;

        setLoading(true)
        setError("")

        try {
            const results = await apiCon(search)

            setBooks(results)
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
                onChange={(event)=>{setSearch(event.target.value)}} />

                <button type="submit" disabled={loading}>
                {loading ? "Buscando..." : "Buscar"}
                </button>
            </form>

            {error && <p>{error}</p>}

            <section>
                {books.map(book => (
                    <article key={book.key}>
                        { book.cover_i ? 
                        <img 
                        src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} 
                        alt={`Portada de ${book.name}`}
                        title={book.name}
                        />
                        : 
                        <p>Sin portada disponible</p>}
                    </article>
                ))}
            </section>
        </main>
    )
}
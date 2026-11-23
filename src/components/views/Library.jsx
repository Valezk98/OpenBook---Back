import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getBooks } from "../../api/books";

export default function Library(){

    const {token} = useContext(AuthContext);

    const [books, setBooks] = useState([])    
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(()=>{
        const loadBooks = async () => {
        try {
            const result = await getBooks(token)

                setBooks(result)
            } catch (error) {
                console.error(error)
                setError("Hubo un error al obetener tus libros")
            } finally {
                setLoading(false)
            }
        }

        if(token){
            loadBooks()
        } else {
            setLoading(false)
        }    

}, [token]);


    return(
        <main>
            <h1>Mi biblioteca</h1>


            {loading && <p>Cargando biblioteca...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && books.length === 0 && (
                <p>Tu biblioteca está vacía</p>
            )}

            {!loading && books.length > 0 && (
                <section>
                    {books.map((book)=>(
                        <article key={book._id}>
                            {book.coverId ? (
                                <img 
                                src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
                                alt={book.title}
                                title={book.title}/>
                            ):(
                                <p>Sin portada</p> )
                            }
                            <h2>{book.title}</h2>

                            <p>Autor/a: {book.author.join(",") || "Desconocido"}</p>

                            <p>Estado: {book.status}</p>

                            {book.rating !== null && (
                                <p>Puntuación: {book.rating}/10</p>
                            )}

                            {book.notes && (
                                <p>Notas: {book.notes}</p>
                            )}

                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}
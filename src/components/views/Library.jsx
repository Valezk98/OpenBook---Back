import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getBooks, updateBook, deleteBook } from "../../api/books";
import BookCover from "../BookCover.jsx";

export default function Library(){

    const {token} = useContext(AuthContext);

    const [books, setBooks] = useState([])    
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const handleUpdateBooks = async(bookId, field, value) =>{
        try {

            const fieldToUpdate = {
                [field]: value
            }

            await updateBook(bookId, fieldToUpdate, token);

            //prevBooks es el/los libro/s actual/es
            setBooks((prevBooks)=>(
                prevBooks.map( (book)=>(book._id === bookId ? {...book, ...fieldToUpdate} : book) )
            ))
        } catch (error) {
            console.error(error)
            setError("No se ha podido actualizar el libro, intenta nuevamente")
        }
    }

    const handleDeleteBooks = async(bookId) =>{
        try {

            let confirm = window.confirm("¿Eliminar este libro? Esta acción es irreversible")

            if (!confirm) return;

            await deleteBook(bookId, token)

            setBooks(prevBooks => (
                prevBooks.filter((book) => (book._id !== bookId))
            ))
        } catch (error) {
            console.error(error)
            setError("No se pudo eliminar, intentalo nuevamente")
        }
    }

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
                            <button
                            onClick={()=>{handleDeleteBooks(book._id)}}
                            >Eliminar</button>

                            <BookCover
                                key={book.coverId || book._id}
                                coverId={book.coverId}
                                title={book.title}
                                imageTitle={book.title}
                                size="M"
                                className="w-24 rounded-lg object-cover"
                            />
                            <h2>{book.title}</h2>

                            <p>Autor/a: {book.author.join(",") || "Desconocido"}</p>

                            <label htmlFor={`status-${book._id}`}>
                                <p>Estado: </p>
                            </label>
                            <select 
                            id={`status-${book._id}`}
                            value={book.status}
                            onChange={(e)=> handleUpdateBooks(book._id, "status" ,e.target.value )}>
                                <option value="Por leer">Por leer</option>
                                <option value="Leyendo">Leyendo</option>
                                <option value="Leído">Leído</option>
                                <option value="Abandonado">Abandonado</option>
                                <option value="En pausa">En pausa</option>                                
                            </select>

                            <label htmlFor={`rating-${book._id}`}>
                                <p>Puntuación</p>
                            </label>
                                <input type="number" 
                                id={`rating-${book._id}`}
                                defaultValue={book.rating ?? ""}
                                min="0"
                                max="10"
                                step="1"
                                onBlur={(e)=>{
                                    const newRating = e.target.value === "" ? null : Number(e.target.value);

                                    const invalidRating = !Number.isInteger(newRating) || newRating < 0 || newRating > 10 

                                    if(invalidRating){
                                        e.target.value = book.rating ?? 0;
                                        return;
                                    }

                                    if(newRating !== book.rating){
                                        handleUpdateBooks(book._id, "rating", newRating)
                                    }
                                }}/>
                            
                            <label htmlFor={`notes-${book._id}`}>
                                <p>Nota personal</p>
                            </label>
                            <textarea 
                            id={`notes-${book._id}`}
                            defaultValue={book.notes ?? ""}
                            onBlur={(e)=>{
                                const newNotes = e.target.value;
                                if (newNotes !== book.notes ?? "" )
                                {
                                    handleUpdateBooks(book._id, "notes", newNotes)
                                }
                            }}
                            ></textarea>

                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}
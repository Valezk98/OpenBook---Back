import getBookDetails from "../../api/openL.js";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.jsx"
import { getBooks } from "../../api/books.js"

export default function BookPage(){
    const {workId} = useParams();
    const { token } = useContext(AuthContext);

    const [userBook, setUserBook] = useState(null);
    const [checkingLibrary, setCheckingLibrary]= useState(true);
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    
    useEffect(()=>{
        const fetchBook = async () =>{
            try {
                setLoading(true)
                setError("")

                const data = await getBookDetails(workId)

                setBook(data)
            } catch (error) {
                console.error(error)
                setError("No se pudo obtener información del libro, intenta de nuevo")
            } finally {
                setLoading(false)
            }
        }

    fetchBook();
    
    }, [workId]);


    useEffect(()=>{
        const checkLibrary = async() =>{
            if(!token){
                setUserBook(null);
                setCheckingLibrary(false);
            }

            try {
                setCheckingLibrary(true);
                const books = await getBooks(token);
                const foundBook = books.find((item)=>item.openLibraryKey === `/works/${workId}`)

                setUserBook(foundBook || null)
            } catch (error) {
                console.error(error);
            } finally {
                setCheckingLibrary(false)
            }
        };

        checkLibrary();

    }, [workId, token])


    if(loading){
        return <p>Cargando información...</p>
    }

    if(error){
        return <p>{error}</p>
    }

    if(!book){
        return <p>No se encontró el libro</p>
    }

    const description = typeof book.description === "String" ? book.description : book.description?.value;

    const coverId = book.covers?.[0]

    return(
        <div>
            <h1>{book.title}</h1>
            {book.subtitle && (
                <h2>{book.subtitle}</h2>
            )}
            <div>
                {coverId ? (
                    <img
                    src={`https://covers.openlibrary.org/b/id/${coverId}-L.jpg`}
                    alt={`Portada de ${book.title}`}
                    />
                    ) : (
                        <p>Sin portada disponible</p>
                    )}
            </div>

            <p>
                <strong>Autor/es: </strong>{book.authorNames?.join(", ") || "Desconocido"}
            </p>

            <p>
                <strong>Primera publicación: </strong>
                    {book.first_publish_date || "Sin información"}
            </p>

            {book.subjects?.length > 0 && (
                <div>
                    <h3>Temáticas</h3>

                    <div>
                        {book.subjects.slice(0, 8).map((subject,index) => (
                            <span key={`${subject}-${index}`}>
                                {subject}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <section>
                <h2>Descripción</h2>

                <p>
                    {description || "No hay una descripción disponible."}
                </p>
            </section>

            <a
                href={`https://openlibrary.org/works/${workId}`}
                target="_blank"
            >
                Consultar en Open Library
            </a>

            <section>
                <h2>Mi biblioteca</h2>

                {!token ? (
                    <p>Iniciá sesión para gestionar tu biblioteca.</p>

                ) : checkingLibrary ? (
                    <p>Comprobando tu biblioteca...</p>

                ) : userBook ? (
                    <>
                        <p>Este libro ya está en tu biblioteca.</p>

                        <p>Estado: {userBook.status}</p>

                        <p>
                            Puntuación: {
                                userBook.rating === 0
                                ? "Sin puntuar"
                                : `${userBook.rating}/10`
                            }
                        </p>

                        <p>Notas: {userBook.notes || "Sin notas"}</p>
                    </>

                ) : (
                    <p>Este libro todavía no está en tu biblioteca.</p>
                )}
            </section>
        </div>
    )
}
import getBookDetails from "../../api/openL.js";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.jsx"
import addBook, { getBooks, updateBook } from "../../api/books.js"

export default function BookPage(){
    const {workId} = useParams();
    const { token } = useContext(AuthContext);

    const [userBook, setUserBook] = useState(null);
    const [checkingLibrary, setCheckingLibrary]= useState(true);
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updateError, setUpdateError] = useState("");
    const [addingBook, setAddingBook] = useState(false)
    const [addError, setAddError] = useState("")

    const handleAddBook= async() =>{
        try {
            setAddingBook(true);
            setAddError("")

            const bookToAdd = {
                key: `/works/${workId}`,
                title: book.title,
                author_name: book.authorNames || [],
                cover_i: book.covers?.[0] ?? null
            }

            const response = await addBook(bookToAdd, token);

            setUserBook(response.book)
        } catch (error) {
            console.error(error)
            setAddError("No se puedo agregar el libro, intentalo nuevamente")
        }
    }

    const handleUpdateUserBook = async(field, value)=>{
        try {
            const fieldToUpdate = { [field]: value}

            await updateBook(userBook._id, fieldToUpdate, token);

            setUserBook((prevBook)=>({...prevBook, ...fieldToUpdate}))
        } catch (error) {
            console.error(error)
            setUpdateError("No se ha podido actualizar, intentalo nuevamente.")
        }
    }
    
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
                return;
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

    const description = typeof book.description === "string" ? book.description : book.description?.value;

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

                        <div>
                            <label htmlFor="status">
                                Estado de lectura:
                            </label>

                            <select
                                id="status"
                                value={userBook.status}
                                onChange={(e) =>
                                    handleUpdateUserBook("status", e.target.value)
                                }
                            >
                                <option value="Por leer">Por leer</option>
                                <option value="Leyendo">Leyendo</option>
                                <option value="Leído">Leído</option>
                                <option value="Abandonado">Abandonado</option>
                                <option value="En pausa">En pausa</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="rating">
                                Puntuación personal:
                            </label>

                            <input
                                key={userBook._id}
                                type="number"
                                id="rating"
                                defaultValue={userBook.rating ?? 0}
                                min="0"
                                max="10"
                                step="1"
                                onBlur={(e) => {
                                    const newRating = e.target.value === ""
                                        ? 0
                                        : Number(e.target.value);

                                    const invalidRating =
                                        !Number.isInteger(newRating) ||
                                        newRating < 0 ||
                                        newRating > 10;

                                    if (invalidRating) {
                                        e.target.value = userBook.rating ?? 0;
                                        return;
                                    }

                                    if (newRating !== userBook.rating) {
                                        handleUpdateUserBook("rating", newRating);
                                    }
                                }}
                            />
                        </div>

                        <div>
                            <label htmlFor="notes">
                                Notas personales:
                            </label>

                            <textarea
                                key={userBook._id}
                                id="notes"
                                defaultValue={userBook.notes ?? ""}
                                onBlur={(e) => {
                                    const newNotes = e.target.value;

                                    if (newNotes !== (userBook.notes ?? "")) {
                                        handleUpdateUserBook("notes", newNotes);
                                    }
                                }}
                            />
                        </div>

                        {updateError && <p>{updateError}</p>}
                    </>

                ) : (
                   <>
                     <p>Este libro todavía no está en tu biblioteca.</p>

                     <button onClick={handleAddBook} disabled={addingBook}>
                        {addingBook ? "Agregando..." : "Agregar"}
                     </button>

                     {addError && <p>{addError}</p>}
                   </>
                )}
            </section>
        </div>
    )
}
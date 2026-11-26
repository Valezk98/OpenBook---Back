import { Link } from "react-router-dom"

export default function BookCard({book, onAddBook}){
    return(
        <article>
            {
                !book.cover_i ? <p>No hay portada disponible</p>
                :
                <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={`Portada de ${book.title}`}/>
            }
            <h2>{book.title}</h2>
            <p>Autor/a: {book.author_name || "Desconocido"}</p>
            <p>Primera publicación: {book.first_publish_year || "Desconocido"}</p>

            <button onClick={()=> onAddBook(book)}>
                Agregar a mi biblioteca
            </button>
            <Link to={`/book/${book.key.split("/").pop()}`}>
                Ver detalles
            </Link>
        </article>
    )
}
import { Link } from "react-router-dom";
import BookCover from "./BookCover";

export default function BookCard({ book, onAddBook }) {

    const workId = book.key?.split("/").pop();

    const authors = book.author_name?.join(", ") || "Autor desconocido";

    return (
        <article className="book-card">

            {/* PORTADA */}

            <div className="book-card__cover-wrapper">
                <BookCover
                    key={book.cover_i || "fallback"}
                    coverId={book.cover_i}
                    title={book.title}
                    size="M"
                    className="book-card__cover"
                />
            </div>

            {/* INFORMACIÓN */}
            <div className="book-card__body">

                <h2 className="book-card__title">
                    {book.title}
                </h2>

                <p className="book-card__author">
                    {authors}
                </p>

                {book.first_publish_year && (
                    <p className="book-card__year">
                        Publicado en {book.first_publish_year}
                    </p>
                )}

                {/* ACCIONES */}
                <div className="book-card__actions">

                    <Link to={`/book/${workId}`} className="btn-secondary">
                        Ver detalles
                    </Link>

                    <button type="button" className="btn-primary" onClick={() => onAddBook(book)}>
                        Agregar
                    </button>
                </div>
            </div>
        </article>
    );
}
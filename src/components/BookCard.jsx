export default function BookCard({book}){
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
            <p>Autor/a: {book.author_name}</p>
            <p>Primera publicación: {book.first_publish_year}</p>
        </article>
    )
}
//este archivo se encarga de mandar los datos al backend

import axios from "axios";

export default async function addBook(book, token){

    //datos enviados al backend
    const bookData = {
        openLibraryKey: book.key,
        title: book.title,
        author: book.author_name || [],
        coverId: book.cover_i ?? null
    }

    const response = await axios.post("http://localhost:4000/api/books", bookData,
        {
            headers: 
            {
                Authorization: `Bearer ${token}`
            }
        }
    )

    return response.data
}

export async function getBooks(token){
    const response = await axios.get("http://localhost:4000/api/books",
        {headers: {
            Authorization : `Bearer ${token}`
        }}
    )

    return response.data;
}

export async function updateBook(bookId, bookData, token){

    const response = await axios.patch(`http://localhost:4000/api/books/${bookId}`,
        bookData, { headers: { Authorization : `Bearer ${token}`}}
    )

    return response.data;
}

export async function deleteBook(bookId, token){

    const response = await axios.delete(`http://localhost:4000/api/books/${bookId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )

    return response.data
}
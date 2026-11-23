//este archivo se encarga de mandar los datos al backend

import axios from "axios";

export default async function addBook(book, token){

    const response = await axios.post("http://localhost:4000/api/books",
        {
            openLibraryKey: book.key,
            title: book.title,
            author: book.author_name || [],
            cover: book.cover_i || null
        },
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
    const response = axios.get("http://localhost:4000/api/books",
        {headers: {
            Authorization : `Bearer ${token}`
        }}
    )

    return response.data
}
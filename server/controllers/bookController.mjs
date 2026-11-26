import book from "../model/bookModel.mjs";

//obtener los libros del usuario(READ)

export const getBooks = async (req, res) => {
    try {
        const books = await book.find({
            userId: req.user.userId
        })

        return res.status(200).json(books)
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los libros: ", error})
    }
}

//agregar los libros en la biblioteca personal (create)

export const addBooks = async (req, res) =>{
    try {

        const { openLibraryKey, title, author, coverId} = req.body

        const newBook = new book({
            userId: req.user.userId,
            openLibraryKey,
            title,
            author,
            coverId
        });

        await newBook.save();

        res.status(201).json({ message: "Libro agregado correctamente", book: newBook })
    } catch (error) {

        //el error deberia ser de duplicado no del server como tal
        if(error.code === 11000){
            return res.status(409).json({ message: 'El libro ya existe en tu biblioteca'})
        }
        res.status(500).json({message: "Error interno del servidor, no se pudo agregar el libro"})
    }
}

//Actualizar, estado, rating y notas (UPDATE)

export const updateBook = async (req, res) => {
    try {
        const {status, rating, notes} = req.body;

        const fieldsToUpdate = {};

        if (status !== undefined) fieldsToUpdate.status = status;
        if( rating !== undefined) fieldsToUpdate.rating = rating;  
        if( notes !== undefined) fieldsToUpdate.notes = notes;

        
        const updateBook = await book.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.userId
            },
            {
                status,
                rating,
                notes
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        )

        if(!updateBook){
            res.status(404).json({ message : "Libro no encontrado"})
        }

        res.status(200).json({
            message: "Actualizado",
            book: updateBook
        })

    } catch (error) {
        res.status(500).json({
            message: "Error al actualizar",
            error: error.message
        })
    }
}

//Borrar un libro de la biblioteca de uno (DELETE)

export const deleteBook = async (req, res) =>{
    try {
        const deletedBook = await book.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.userId
        });

        if(!deletedBook){
            res.status(404).json({message: "Libro no encontrado"})
        }

        res.status(200).json({ message : "Libro eliminado"})

    } catch (error) {
        res.status(500).json({ message: "Error interno ", error: error.message})
    }
}

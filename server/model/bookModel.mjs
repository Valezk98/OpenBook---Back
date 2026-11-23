import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
// el usuario
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
//el libro de open library
    openLibraryKey: {
        type: String,
        required: true
    },
//titulo del libro
    title: {
        type: String,
        required: true
    },
//autor
    author: {
        type: [String],
        default: []
    },
//id de la portada de open library
    coverId: {
        type: Number,
        default: null
    },
//el estado de lectura del libro
    status: {
        type: String,
        enum: ["Por leer", "Leyendo", "Leído", "Abandonado", "En pausa"],
        default: "Por leer"
    },
//la puntuación que le da el propio usuario
    rating: {
        type: Number,
        min: 1,
        max: 10,
        default: null
    },
//alguna nota que le quiera dejar
    notes: {
        type: String,
        default: ""
    },
//cuando lo agregó a su lista
    addedAt: {
        type: Date,
        default: Date.now
    }
});

//Indice para evitar que un usuario agregre el mismo libro mas de una vez
bookSchema.index({ userId: 1, openLibraryKey: 1 }, { unique: true})

const book = mongoose.model("Book", bookSchema, 'books');

export default book;
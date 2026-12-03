import { setServers } from 'node:dns/promises';

setServers(['1.1.1.1', '8.8.8.8']);

import mongoose from 'mongoose';

export const connectDB = async() =>{
    try {
        const uri = process.env.MONGO_DB;
        if(!uri) { throw new Error("No se encontró MONGO_DB") }

        await mongoose.connect(uri)
        console.log("Conexión exitosa a la DB!")
    } catch(error){
        console.error("Falló la conexión a la base de datos:", error)
        throw error
    }
}
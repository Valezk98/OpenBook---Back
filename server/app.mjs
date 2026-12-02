import express from "express";
import { connectDB } from "./DBconfig/DBcon.mjs";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.mjs";
import bookRoutes from "./routes/bookRoutes.mjs";
import userRoutes from "./routes/userRoutes.mjs"
import adminRoutes from "./routes/adminRoutes.mjs";

dotenv.config();

const PORT = process.env.PORT || 4000;

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//rutas
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);
app.use("/api/admin", adminRoutes);

const startServer = async () => {
    await connectDB();
    app.listen(PORT, ()=>{
        console.log('Servidor corriendo en ', PORT)
    })
}

startServer();


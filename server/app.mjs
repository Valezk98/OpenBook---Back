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
const allowedOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map((origin) => origin.trim())
    : true;

app.use(express.json());
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

//health check
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

//rutas
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);
app.use("/api/admin", adminRoutes);

//ruta no encontrada
app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" })
})

//manejo global de errores
app.use((error, req, res, next) => {
    console.error(error)
    if (res.headersSent) {
        return next(error)
    }
    res.status(500).json({ message: "Error interno del servidor" })
})

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, "0.0.0.0", ()=>{
            console.log('Servidor corriendo en ', PORT)
        })
    } catch (error) {
        console.error("No se pudo iniciar el servidor:", error)
        process.exit(1)
    }
}

startServer();

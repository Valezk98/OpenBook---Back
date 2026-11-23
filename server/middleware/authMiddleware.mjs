import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next) =>{
    try {
        //obtener el token del header
        const authHeader = req.headers.authorization
        console.log(`Auth header: ${authHeader}`)

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({message: "No autorizado"})
        }

        //extraerlo
        const token = authHeader.split(" ")[1];

        //verificar que el token sea valido
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
        console.log("verifyToken", verifyToken)

        //Guardar los datos del user en la request
        req.user = verifyToken;

        next()
    } catch (error) {
        res.status(400).json({ message : "token invalido o expirado"})
    }
}

export default authMiddleware;
const adminMiddleware = (req, res, next)=>{

    if(req.user?.role !== "admin"){
        return res.status(403).json({ message: "No tienes permisos para realizar esta acción"})
    };

    next()
}

export default adminMiddleware;
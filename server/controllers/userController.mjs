import bcrypt from "bcryptjs";
import user from "../model/userModel.mjs";
import book from "../model/bookModel.mjs";

//obtener el perfil

export const getProfile = async (req, res) =>{
    try {

        res.set("Cache-control", "no-store")
        const profile = await user.findById(req.user.userId).select("-password")

        if(!profile){
            return res.status(404).json({ message: "Perfil de usuario no encontrado"})
        }

        res.status(200).json(profile)
    } catch (error) {
        res.status(500).json({ message: "Error interno" })
    }
}

//actualizar el perfil

export const updateProfile = async(req, res) =>{
    try {
        const { name, email, password } = req.body;

        const userProfile = await user.findById(req.user.userId)

        if(!userProfile){
            res.status(404).json({
                message: "Perfil de usuario no encontrado"
            })
        }

        //por si no quiero modificar todos los campos
        if(name !== undefined){
            userProfile.name = name;
        }
        if(email !== undefined){
            userProfile.email = email;
        }
        if(password !== undefined){
            userProfile.password = await bcrypt.hash(password, 10)
        };

        await userProfile.save();

        res.status(200).json({
            message: "Perfil actualizado",
            user: {
                id: userProfile.id,
                name: userProfile.name,
                email: userProfile.email,    
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Error interno", error: error.message})
    }
}

//borrar el perfil

export const deleteProfile = async(req, res) => {
    try {
        const userProfile = user.findById(req.user.userId)

        if(!userProfile){
            res.status(404).json({ message: "Perfil no encontrado" })
        }

        await book.deleteMany({userId: req.user.userId})

        await userProfile.findByIdAndDelete(req.user.userId)

        res.status(200).json({
            message: "Perfil eliminado"
        })
    } catch (error) {
        res.status(500).json({ message: "Error interno"})
    }
}
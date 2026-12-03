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
        const { name, email, currentPassword, newPassword } = req.body;

        const userProfile = await user.findById(req.user.userId)

        if(!userProfile){
            return res.status(404).json({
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
        
        //se comprueba si se envió desde el front alguno de los dos campos
        const changingPassword = currentPassword !== undefined || newPassword !== undefined;

        if(changingPassword){
            if(!currentPassword || !newPassword){
                return res.status(400).json({message: "Debes proporcionar ambas contraseñas"})
            };

            const passMatch = await bcrypt.compare(currentPassword, userProfile.password)

            if(!passMatch){ 
                return res.status(400).json({message: "La contraseña actual es incorrecta"})
            };

            userProfile.password = await bcrypt.hash(newPassword, 10)
        }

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
        console.error(error)
        if (error.code === 11000) {
            return res.status(409).json({ message: "El email ya está registrado", field: "email" })
        }
        res.status(500).json({ message: "Error interno", error: error.message})
    }
}

//borrar el perfil

export const deleteProfile = async(req, res) => {
    try {

        const {currentPassword} = req.body;

        const userProfile = await user.findById(req.user.userId)

        if(!userProfile){
           return res.status(404).json({ message: "Perfil no encontrado" })
        }

        // comprobar que se haya colocado la contraseña 
        if(!currentPassword){
            return res.status(400).json({message: "Por favor, escribe la contraseña de la cuenta"})
        }
        //verificar la contraseña actual
        const passMatch = await bcrypt.compare(currentPassword, userProfile.password)

        if(!passMatch){
            return res.status(400).json({ message: "La contraseña es incorrecta"})
        }

        await book.deleteMany({userId: req.user.userId})

        await user.findByIdAndDelete(req.user.userId)

        res.status(200).json({
            message: "Perfil eliminado"
        })
    } catch (error) {
        res.status(500).json({ message: "Error interno"})
    }
}
import user from "../model/userModel.mjs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//Registro

export const userRegister = async (req,res)=>{
    try {
        const {name, email, password, birthDate} = req.body;

        //0 - validar campos obligatorios
        if(!name || !email || !password){
            return res.status(400).json({
                message: "Nombre, email y contraseña son obligatorios",
                field: !name ? "name" : !email ? "email" : "password"
            })
        }

        //1 - si existe?
        const userExist = await user.findOne({email})

        if(userExist){
            return res.status(400).json({message: 'El mail ingresado ya está registrado', field: 'email'})
        }

        //2 - validar la fecha de nacimiento
        const parsedBirthDate = new Date(`${birthDate}T00:00:00Z`);

         if (
            !birthDate ||
            Number.isNaN(parsedBirthDate.getTime()) ||
            parsedBirthDate > new Date()
        ) {
            return res.status(400).json({
                message: "La fecha de nacimiento no es válida",
                field: "birthDate"
            });
        }

        //3- encriptado de pass
        const hashedPassword = await bcrypt.hash(password, 10)

        //4- crear el user
        const newUser = await user.create({ name, email, password: hashedPassword, birthDate: parsedBirthDate})

        const token = jwt.sign(
            {
                name: newUser.name,
                email: newUser.email,
                userId: newUser._id,
                role: newUser.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(201).json({ message : 'Usuario registrado correctamente',token, user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email 
    }})
    } catch (error) {
        console.error(error)
        res.status(500).json({ message : 'Error interno del servidor: ', error: error.message})
    }
}

//LOGIN

export const userLogin = async(req,res)=>{
    try {
        const {email, password} = req.body
        
        //1- buscar el usuario
        const userExist = await user.findOne({email})

        //2- si no existe?
        if(!userExist){
            return res.status(401).json({
                message: 'email y/o contraseña incorrectos'
            })
        }

        //3- comparar las contraseñas
        const passMatch = await bcrypt.compare(password, userExist.password);

        //4- si no hacen match las contraseñas
        if(!passMatch)
            {return res.status(401).json({
                message: 'email y/o contraseña incorrectos'
            })}
        
        //5- Generar el JWT
        const token = jwt.sign(
            { 
                name: userExist.name,
                email: userExist.email,
                userId: userExist._id,
                role: userExist.role 
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d'}
        )

        //6- respuesta final
        res.status(200).json({
            message: 'Inicio de sesión exitoso',
            token,
            user: {
                name: userExist.name,
                id: userExist._id,
                email: userExist.email,
                role: userExist.role
            }})

            
    } catch (error){
        res.status(500).json({
            message: `Error al iniciar sesión: ${error}`
        })
    }
}
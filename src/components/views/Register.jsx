import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register(){

    const {login} = useContext(AuthContext)

    const navigate = useNavigate()

    const {register, handleSubmit, formState : { errors, isSubmitting}} = useForm();

    const [message, setMessage] = useState("");
    const [error, setError] = useState("")


    // Envio del formulario

    const onSubmit = async (data) =>{
        setMessage("")
        setError("")

        try {
            const response = await axios.post( "http://localhost:4000/api/auth/register", data)

            login(response.data.user, response.data.token)
            navigate("/", {replace: true})
        } catch (error) {
            setError(error.response?.data?.message || "No se pudo completar el registro")
        }
    }

    return(
        <div>
            <h1>Crear cuenta</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="name">Tu nombre de usuario</label>
                    <input type="text" id="name" {...register("name", {required: "El nombre es obligatorio"})} />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>

                <div>
                    <label htmlFor="email">Tu correo electrónico</label>
                    <input type="email" id="email" {...register ("email", {required : "El email es obligatorio"})}/>
                    {errors.email && <p>{errors.email.message}</p>}
                </div>

                <div>
                    <label htmlFor="password">Tu contraseña</label>
                    <input type="password" id="password" {...register("password", {required: "ingresa una contraseña"})}/>
                    {errors.password && <p>{errors.password.message}</p>}
                </div>

                <div>
                    <label htmlFor="birthDate">Tu fecha de nacimiento</label>
                    <input type="date" id="birthDate" {...register("birthDate", {required: "Ingresa tu fecha de nacimiento"})}/>
                    {errors.birthDate && <p>{errors.birthDate.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registrando..." : "Registrarse"}
                </button>
            </form>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
        </div>
    )
}
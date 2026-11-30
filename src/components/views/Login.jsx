import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

 
export default function Login(){

    const navigate = useNavigate();

    const {register, handleSubmit, reset, formState : { errors, isSubmitting }} = useForm()
    
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    
    const {login} = useContext(AuthContext)

    const onSubmit = async (data) =>{
        
        setMessage("");
        setError("");

        try {
            const response = await axios.post("http://localhost:4000/api/auth/login", data)

            login(response.data.user, response.data.token)

            navigate("/", {replace: true})
            
            setMessage(response.data.message)

            reset()
        } catch (error) {
            if (error.response?.status === 401) {
        setError("Correo electrónico o contraseña incorrectos.");
            } else {
        setError("No se pudo iniciar sesión. Intentalo nuevamente.");
        }
        }
    }


    return(
        <div>
            <h1>Iniciar sesión</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="email">Ingresa tu correo electrónico</label>
                    <input type="email" id="email" {...register("email", {required: "El campo es obligatorio"})} />
                    {errors.name && <p>{errors.email.message}</p>}
                </div>

                <div>
                    <label htmlFor="password">Ingresa tu contraseña</label>
                    <input type="password" id="password" {...register("password", {required: "El campo es obligatorio"})}/>
                    {errors.message && <p>{errors.password.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Ingresando..." : "Ingresar"}
                </button>
            </form>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
        </div>
    )
}
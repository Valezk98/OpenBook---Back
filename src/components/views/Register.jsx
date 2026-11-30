import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { registerSchema } from "../../schemas/register.js";

export default function Register(){

    const {login} = useContext(AuthContext)

    const navigate = useNavigate()

    const {register, handleSubmit, setError, formState : { errors, isSubmitting}} = useForm({
        resolver: zodResolver(registerSchema),
        mode: "onBlur"
    });

    const onSubmit = async (data) =>{
        try {
            const response = await axios.post( "http://localhost:4000/api/auth/register", data)

            login(response.data.user, response.data.token)
            navigate("/", {replace: true})
        } catch (error) {
            const field = error.response?.data?.field;
            const message = error.response?.data?.message || "No se pudo completar el registro";

            if (["name", "email", "password", "birthDate"].includes(field)) {
                setError(field, { type: "server", message });
            } else {
                setError("root", { type: "server", message });
            }
        }
    }

    return(
        <div>
            <h1>Crear cuenta</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="name">Tu nombre de usuario</label>
                    <input type="text" id="name" {...register("name")} />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>

                <div>
                    <label htmlFor="email">Tu correo electrónico</label>
                    <input type="email" id="email" {...register("email")}/>
                    {errors.email && <p>{errors.email.message}</p>}
                </div>

                <div>
                    <label htmlFor="password">Tu contraseña</label>
                    <input type="password" id="password" {...register("password")}/>
                    {errors.password && <p>{errors.password.message}</p>}
                </div>

                <div>
                    <label htmlFor="birthDate">Tu fecha de nacimiento</label>
                    <input type="date" id="birthDate" {...register("birthDate")}/>
                    {errors.birthDate && <p>{errors.birthDate.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registrando..." : "Registrarse"}
                </button>
            </form>

            {errors.root && <p>{errors.root.message}</p>}
        </div>
    )
}
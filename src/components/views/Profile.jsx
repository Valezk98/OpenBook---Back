import { AuthContext } from "../../context/AuthContext";
import { useState, useEffect, useContext } from "react";
import { getProfile } from "../../api/users";

export default function Profile (){
    const {token} = useContext(AuthContext);

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(""); 

    useEffect(()=>{
        const fetchProfile = async() =>{
            try {
                setLoading(true)

                const response = await getProfile(token)

                setProfile(response)
            } catch (error) {
                console.error(error)
                setError("No se pudo obtener el perfil, por favor recarga la página")
            } finally {
                setLoading(false)
            }
        }

        if(token){
            fetchProfile()
        }
    }, [token]);

    if(loading){ return <p>Cargando perfil...</p> }

    if(error){ return <p>{error}</p> }

    if(!profile){ return <p>Perfil no encontrado</p>}

    const birthDate = profile.birthDate
    ? profile.birthDate.slice(0, 10).split("-").reverse().join("/")
    : "Sin información";


    return(
        <main>
            <h1>Perfil de {profile.name}</h1>

            <p><strong>Nombre: </strong>{profile.name}</p>

            <p><strong>email: </strong>{profile.email}</p>

            <p><strong>fecha de nacimiento: </strong>{birthDate}</p>
        </main>
    )

} 
import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const AuthContext = createContext()

export default function AuthProvider({children}){
    
    const [user, setUser] = useLocalStorage("user", null)
    const [token, setToken] = useLocalStorage("token", null)

    //recibe los datos del user que devuelve el backend, el token y actualiza los estaods
    const login = (userData, jwt) =>{
        setUser(userData)
        setToken(jwt)
    }
    //los estados vuelven a null, ya no hay usuario autenticado
    const logout = () =>{
        setUser(null)
        setToken(null)
    }

    return(
        <AuthContext.Provider value={{user, token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}


import { useState, useEffect } from "react";

export default function useLocalStorage(key, initial){

    //recuperar los datos al iniciarse el estado
    const [value, setValue] = useState(()=>{
        try {
            const savedValue = localStorage.getItem(key);

            return savedValue !== null ? JSON.parse(savedValue) : initial
        } catch (error) {
            console.warn("Error al recuperar datos: ", error)
            return initial
        }
    })

    //cuando value cambia, este useEffect guarda el valor nuevo en el local storage automaticamente
    //si el user cierra la sesión, ya no queda value en null, se borra

    useEffect(()=>{
        if (value === null){
            localStorage.removeItem(key)
        } else {
            localStorage.setItem(key, JSON.stringify(value))
        }
    }, [key, value])

    //sincronización entre pestañas

    useEffect(()=>{
        const sync = (event) =>{
            if(event.key !== key) return; 

            if(event.newValue === null){
                setValue(initial);
                return
            };

            try {
                setValue(JSON.parse(event.newValue))
            } catch (error) {
                console.warn("Error al recuperar datos: ", error)
            };
        };

        window.addEventListener("storage", sync)

    return ()=>{
        window.removeEventListener("storage", sync);}

    },[key, initial]);

    return [value, setValue]
    }

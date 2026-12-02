import axios from "axios";

const API_URL = import.meta.env.VITE_ADMINURL;

export const getAdminUsers = async(token) =>{
    const response = await axios.get(`${API_URL}/users`,
        {
            headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )

    return response.data.users;
}

export const getAdminUserBooks = async(token, userId)=>{
    const response = await axios.get(`${API_URL}/users/${userId}/books`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )

    return response.data
}

export const deleteAdminUsers = async(token, userId) =>{
    const response = await axios.delete(`${API_URL}/users/${userId}/books`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )

    return response.data
}
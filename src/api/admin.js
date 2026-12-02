import axios from "axios";

const API_URL = import.meta.env.VITE_ADMINURL;

export const getAdminUsers = async (token, page = 1) => {
    const response = await axios.get(`${API_URL}/users`, {
        params: { page },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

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

export const deleteAdminUser = async(token, userId) =>{
    const response = await axios.delete(`${API_URL}/users/${userId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    )

    return response.data
}
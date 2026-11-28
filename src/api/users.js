import axios from "axios";

export async function getProfile(token){
    const response = axios.get('http://localhost:4000/api/users/me',
        {
            headers: { Authorization: `Bearer ${token}` }
        }
    );

    return response.data
}
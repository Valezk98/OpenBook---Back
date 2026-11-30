import axios from "axios";

export async function getProfile(token){
    const response = await axios.get('http://localhost:4000/api/users/me',
        {
            headers: { Authorization: `Bearer ${token}` }
        }
    );

    return response.data
}

export async function updateProfile(profileData, token){
    const response = await axios.patch('http://localhost:4000/api/users/me', profileData,
        {
            headers: {Authorization: `Bearer ${token}`}
        }
    )

    return response.data
}

export async function deleteProfile(token, currentPassword){
    const response = await axios.delete('http://localhost:4000/api/users/me',
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                currentPassword
            }
        }
    )

    return response.data
}
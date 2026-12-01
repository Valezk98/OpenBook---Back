import axios from "axios";

const api = import.meta.env.VITE_APIURL

export default async function apiCon(query){
        const response = await axios.get(api, {
            params:{
                q: query,
                fields: "key, title, author_name, first_publish_year,cover_i,subject,ia,availability",
                
            }
        })

        return response.data.docs || [];
}
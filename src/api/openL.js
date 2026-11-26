import axios from "axios";

export default async function getBookDetails(workId){
    const response = await axios.get(`https://openlibrary.org/works/${workId}.json` )

    const data = response.data;

    //obtener los nombres de los autores
    const authorNames = await Promise.all(
        (data.authors || []).map(async (item)=>{
            const authorKey = item.author?.key;

            if(!authorKey) return null;

            try {
                const authorResponse = await axios.get(`https://openlibrary.org${authorKey}.json`)

                return authorResponse.data.name
            } catch (error) {
                console.error(error)
                return null
            }
        })
    )
    return {
        ...data, authorNames: authorNames.filter(Boolean)
    }
}
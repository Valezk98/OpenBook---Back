
import axios from "axios";

export default async function getBookDetails(workId) {

    // Obtener información general de la obra y sus ediciones

    const [workResponse, editionsResponse] = await Promise.all([

        axios.get(`https://openlibrary.org/works/${workId}.json`),

        axios.get(
            `https://openlibrary.org/works/${workId}/editions.json`,
            { params: { limit: 50 } }
        ).catch((error) => {
            console.error("No se pudieron obtener las ediciones:", error);
            return null;
        })

    ]);

    const data = workResponse.data;

    const editions = editionsResponse?.data?.entries || [];

    // Buscar una edición vinculada a Internet Archive

    const archiveEdition = editions.find(
        (edition) => edition.ocaid
    );

    // Obtener los nombres de los autores

    const authorNames = await Promise.all(

        (data.authors || []).map(async (item) => {

            const authorKey = item.author?.key;

            if (!authorKey) return null;

            try {
                const authorResponse = await axios.get(
                    `https://openlibrary.org${authorKey}.json`
                );

                return authorResponse.data.name;

            } catch (error) {
                console.error(error);
                return null;
            }
        })

    );
    // Devolver toda la información

    return {
        ...data,

        authorNames: authorNames.filter(Boolean),

        readerId: archiveEdition?.ocaid || null

    };

}

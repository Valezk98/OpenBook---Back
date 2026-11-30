import { useState } from "react";

const FALLBACK_COVER = "/no_cover_img.png";

export default function BookCover({ coverId, title, size = "M", className = "", imageTitle }) {

    const [failedCoverId, setFailedCoverId] = useState(null);

    const hasCover = Boolean(coverId) && failedCoverId !== coverId;

    const handleLoad = (event) => {
        const image = event.currentTarget;

        if (image.naturalWidth < 100 || image.naturalHeight < 100) {
            setFailedCoverId(coverId);
        }
    };

    return (
        <img
            src={hasCover ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : FALLBACK_COVER}
            alt={hasCover ? `Portada de ${title}` : "Portada no disponible"}
            title={imageTitle}
            className={className}
            onLoad={handleLoad}
            onError={() => setFailedCoverId(coverId)}
        />
    );
}

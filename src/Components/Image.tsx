import { useEffect, useRef, useState } from "react"
import "./Image.css"

function Image({ ind, hide, setHide }: { ind: number, hide: boolean, setHide: (value: boolean) => void }) {
    const image = useRef<HTMLImageElement>(null);
    const [selected, setSelected] = useState<number>(ind);
    const thumbnails: string[] = [
        "image-product-1-thumbnail.jpg",
        "image-product-2-thumbnail.jpg",
        "image-product-3-thumbnail.jpg",
        "image-product-4-thumbnail.jpg",
    ];

    useEffect((): void => {
        const product = thumbnails[ind].replace("-thumbnail", "");
        if (image.current) { image.current.src = product; }
        setSelected(ind);
    }, [ind]);

    const handlePrevious = (): void => {
        const index = selected === 0 ? 3 : selected - 1;
        const product = thumbnails[index].replace("-thumbnail", "");
        if (image.current) { image.current.src = product; }
        setSelected(index);
    }

    const handleNext = (): void => {
        const index = selected === 3 ? 0 : selected + 1;
        const product = thumbnails[index].replace("-thumbnail", "");
        if (image.current) { image.current.src = product; }
        setSelected(index);
    }

    const handleClick = (index: number): void => {
        const product = thumbnails[index].replace("-thumbnail", "");
        if (image.current) { image.current.src = product; }
        setSelected(index);
    };

    return (
        <div className={`image ${hide ? "none" : "flex"}`}>
            <div className="close">
                <svg onClick={() => setHide(true)} width="14" height="15" xmlns="http://www.w3.org/2000/svg">
                    <path d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z" fill="#69707D" fillRule="evenodd" />
                </svg>
            </div>
            <div className="main-image">
                <div onClick={handlePrevious} className="arrow left">
                    <svg className="previous" width="12" height="18" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 1 3 9l8 8" stroke="#1D2026" strokeWidth="3" fill="none" fillRule="evenodd" />
                    </svg>
                </div>
                <img ref={image} className="product" src="image-product-1.jpg" alt="product" />
                <div onClick={handleNext} className="arrow right">
                    <svg className="next" width="13" height="18" xmlns="http://www.w3.org/2000/svg">
                        <path d="m2 1 8 8-8 8" stroke="#1D2026" strokeWidth="3" fill="none" fillRule="evenodd" />
                    </svg>
                </div>
            </div>
            <div className="images">
                {thumbnails.map((thumbnail, index) =>
                    <div
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`product-img ${selected === index && "image-selected"}`}
                    >
                        <div className="bg"></div>
                        <img
                            src={thumbnail}
                            alt="thumbnail"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default Image
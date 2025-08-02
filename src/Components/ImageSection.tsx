import { useRef, useState } from "react"
import Image from "./Image"
import "./ImageSection.css"

function ImageSection({ width }: { width: number }) {
    const image = useRef<HTMLImageElement>(null);
    const [selected, setSelected] = useState<number>(0);
    const [hide, setHide] = useState(true);

    const thumbnails: string[] = [
        "image-product-1-thumbnail.jpg",
        "image-product-2-thumbnail.jpg",
        "image-product-3-thumbnail.jpg",
        "image-product-4-thumbnail.jpg",
    ]

    const handleClick = (index: number) => {
        const product = thumbnails[index].replace("-thumbnail", "");
        if (image.current) { image.current.src = product; }
        setSelected(index);
    };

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

    return (
        <>
            <Image ind={selected} hide={hide} setHide={setHide} />
            <section className="image-section">
                <div onClick={() => width > 950 ? setHide(false) : null} className="big-image">
                    <div onClick={handlePrevious} className="mobile mobile-l arrow left">
                        <svg
                            className="previous"
                            width="12"
                            height="18"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M11 1 3 9l8 8"
                                stroke="#1D2026"
                                strokeWidth="3"
                                fill="none"
                                fillRule="evenodd"
                            />
                        </svg>
                    </div>
                    <img
                        className="product-image"
                        ref={image}
                        src="image-product-1.jpg"
                        alt="image-product"
                    />
                    <div onClick={handleNext} className="mobile mobile-r arrow right">
                        <svg
                            className="next"
                            width="13"
                            height="18"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="m2 1 8 8-8 8"
                                stroke="#1D2026"
                                strokeWidth="3"
                                fill="none"
                                fillRule="evenodd"
                            />
                        </svg>
                    </div>
                </div>
                <div className="product-images">
                    {thumbnails.map((thumbnail, index) =>
                        <div
                            key={index}
                            className={selected === index ? "selected" : ""}
                        >
                            <img
                                src={thumbnail}
                                alt="thumbnail"
                                onClick={() => handleClick(index)}
                            />
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

export default ImageSection
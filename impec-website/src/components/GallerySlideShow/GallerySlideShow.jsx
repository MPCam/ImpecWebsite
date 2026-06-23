import { useState } from "react";
import "./GallerySlideShow.css"

export default function GallerySlideShow() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const gallery1 = ("src/Images/gallery1.JPG");
    const gallery2 = ("src/Images/gallery2.JPG");
    const gallery3 = ("src/Images/gallery3.JPG");
    const gallery4 = ("src/Images/gallery4.JPG");
    const gallery5 = ("src/Images/gallery5.JPG");

    const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5];

    function goBack() {
        if (currentIndex === 0) {
            setCurrentIndex(galleryImages.length - 1);
        }else {
            setCurrentIndex(currentIndex - 1)
        }
    }

    function goNext() {
        if (currentIndex === galleryImages.length - 1) {
            setCurrentIndex(0);
        }else {
            setCurrentIndex(currentIndex + 1)
        }
    }

    return (
        <div className="gallery-container">
            <button className="back-btn" onClick={goBack}>
                &#10094;
            </button>
            <img className="gallery-slide" src={galleryImages[currentIndex]} alt="Completed works images"/>
            <button className="next-btn" onClick={goNext}>
                &#10095;
            </button>
        </div>
    )
}
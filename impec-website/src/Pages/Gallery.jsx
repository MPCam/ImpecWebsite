import GalleryMessage from "../components/GalleryMessage/GalleryMessage";
import GallerySlideShow from "../components/GallerySlideShow/GallerySlideShow";
import Thumbnails from "../components/Thumbnails/Thumbnails";

export default function Gallery() {
    return (
        <div className="background-color">
            <GalleryMessage/>
            <GallerySlideShow/>
            <Thumbnails/>
        </div>
    )
}
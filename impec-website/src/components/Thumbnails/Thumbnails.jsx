import "./Thumbnails.css"

export default function Thumbnails() {
    return (
        <div className="thumbnail-container">
            <div>
                <img alt="Facia exterior completed" src="src/Images/gallery1.JPG"/>
            </div>
            <div>
                <img alt="Deck shade mid completion" src="src/Images/gallery2.JPG"/>
            </div>
            <div>
                <img alt="Completed wall to lounge left" src="src/Images/gallery3.JPG"/>
            </div>
            <div>
                <img alt="Completed wall to lounge right" src="src/Images/gallery4.JPG"/>
            </div>
            <div>
                <img alt="Cabin walls mid completion" src="src/Images/gallery5.JPG"/>
            </div>
        </div>
    )
}
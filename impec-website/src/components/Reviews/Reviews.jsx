import "./Reviews.css"

export default function Reviews(props) {
    return (
        <div className="review-container">
            <div className="review-box">
                <h3>{props.review}</h3>
                <p>{props.reviewDescription}</p>
            </div>
        </div>
    )
}
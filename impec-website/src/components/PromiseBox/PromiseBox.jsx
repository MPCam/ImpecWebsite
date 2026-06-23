import "./PromiseBox.css"

export default function PromiseBox(props) {
    return (
        <div className="promise-box-container">
            <div className="promise-box">
                <h3>{props.promise}</h3>
                <p>{props.description}</p>
            </div>
        </div>
    )
}
import "./Footer.css"
import { Link } from "react-router-dom"

export default function Footer() {
    return (
    <div className="footer-container">
        <div className="f-card">
            <p className="copy-right">Copyright &copy; Impec Construction 2024</p>
        </div>
        <div className="f-card">
            <img alt="IMPEC logo name" className="f-logo-name" src="src/Images/logo-name.png"/>
        </div>
        <div className="f-card">
            <div className="icons">
                <Link to = "https://www.instagram.com/impecconstruction/">
                    <img alt="Link to instagram" className="insta-logo" src="src/Images/Instagram_logo.svg.png"/>
                </Link>
                <Link to = "https://www.facebook.com/impecconstruction/">
                    <img alt="Link to facebook" className="facebook-logo" src="src/Images/Facebook_icon.svg.png"/>
                </Link>
            </div>
        </div>
    </div>
)};
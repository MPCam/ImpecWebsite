import { Link } from "react-router-dom";
import "./Banner.css";

export default function Banner() {
    return (
        <div className="banner-container">
            <img className="banner-image" src="src/Images/banner.jpg" alt="IMPEC poster on fence"/>
            <div className="banner-inside-container">
                <img className="h-design" src="src/Images/logo-design.png" alt="IMPEC logo"/>
                <ButtonLink to="/contact"><strong>Talk to us Today!</strong></ButtonLink>
            </div>
        </div>
    )

    function ButtonLink({to, children}) {
        return <Link to={to}><button className="banner-btn">{children}</button></Link>
    }
}
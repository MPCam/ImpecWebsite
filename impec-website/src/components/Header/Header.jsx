import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

export default function Header() {
  const [ isOpen, setIsOpen ] = useState(false);

  return (
    <div className="header-container">
      <div>
        <img alt="IMPEC logo name" className="h-name" src="src/Images/logo-name.png"/>
      </div>
        <ul className={isOpen? "navbar-links mobile" : "navbar-links"}>
          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li>
            <Link to="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>
        </ul>
        <div  className="navbar-icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen? <FaTimes/> : <FaBars/>}
        </div>
    </div>
  );
}
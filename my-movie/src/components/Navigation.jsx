import {NavLink} from "react-router-dom";
import "../styles/Navigation.css";

export default function Navigation() {
    return (
        <nav className="navbar">
            <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : undefined}>Home</NavLink>
            <NavLink to="/favourites" className={({ isActive }) => isActive ? "active-link" : undefined}>Favourites</NavLink>
        </nav>
    )
}
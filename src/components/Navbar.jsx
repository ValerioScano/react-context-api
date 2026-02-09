import style from "./Navbar.module.css"
import { NavLink } from "react-router-dom"

function Navbar() {
    return <ul id="links">
        <li><NavLink to="/" className={style.link}>Homepage</NavLink></li>
        <li><NavLink to="/ProductsListPage" className={style.link}>Products</NavLink></li>
        <li><NavLink to="/AboutUs" className={style.link}>About us</NavLink></li>
    </ul>
}

export default Navbar
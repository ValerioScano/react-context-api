import style from "./Navbar.module.css"
import { NavLink } from "react-router-dom"
import { useBudget } from "../contexts/BudgetContext";


function Navbar() {

    const { budget, setBudget } = useBudget();



    return <ul id="links">
        <li><NavLink to="/" className={style.link}>Homepage</NavLink></li>
        <li><NavLink to="/ProductsListPage" className={style.link}>Products</NavLink></li>
        <li><NavLink to="/AboutUs" className={style.link}>About us</NavLink></li>
        <li><button onClick={() => setBudget(!budget)}>{budget ? "Disattiva modalità Budget" : "Attiva modalità Budget"}</button></li>
    </ul>
}

export default Navbar
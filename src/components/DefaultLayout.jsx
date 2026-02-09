import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

function DefaultLayout() {
    return <>
        <Navbar></Navbar>
        <Outlet></Outlet>
    </>
}

export default DefaultLayout
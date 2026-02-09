// import { useState } from 'react'
// import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Homepage from "./pages/Homepage"
import ProductsListPage from "./pages/ProductsListPage"
import AboutUs from "./pages/AboutUsPage"
import DefaultLayout from "./components/DefaultLayout"
import ProductPage from "./pages/ProductPage"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<Homepage />}></Route>
            <Route path="ProductsListPage" element={<ProductsListPage />}></Route>
            <Route path="AboutUs" element={<AboutUs />}></Route>
            <Route path="ProductsListPage/:id" element={<ProductPage />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

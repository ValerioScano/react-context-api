import axios from "axios"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import style from "./ProductsListPage.module.css"
import { useBudget } from "../contexts/BudgetContext"

function ProductsPage() {
    const { budget } = useBudget()
    const [dataProducts, setDataProducts] = useState([])

    useEffect(() => {
        axios.get("https://fakestoreapi.com/products").catch((error) => console.log(error)).then((res) => {
            setDataProducts(res.data)
        })
    }, [])

    useEffect(() => { console.log(dataProducts) }, [dataProducts])

    const filteredProductsList = dataProducts.filter((product) => product.price <= 30)

    return <>
        <h2>Our Product List</h2>
        <div className={style.flexContainer}>
            {budget ?

                filteredProductsList.map((product) => {
                    return <div key={product.id} className={style.card}>
                        <img src={product.image} alt={product.title} />
                        <p>{product.title}</p>
                        <p>{product.price}€ - Rated: {product.rating.rate}</p>
                        <Link to={`/ProductsListPage/${product.id}`} >Maggiori informazioni</Link>
                    </div>
                })

                :

                dataProducts.map((product) => {
                    return <div key={product.id} className={style.card}>
                        <img src={product.image} alt={product.title} />
                        <p>{product.title}</p>
                        <p>{product.price}€ - Rated: {product.rating.rate}</p>
                        <Link to={`/ProductsListPage/${product.id}`} >Maggiori informazioni</Link>
                    </div>
                })}
        </div>
    </>
}

export default ProductsPage
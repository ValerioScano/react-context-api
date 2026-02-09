import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ProductPage() {

    const { id } = useParams()
    const [productInfo, setProductInfo] = useState(null);


    let productApi = `https://fakestoreapi.com/products/${id}`

    useEffect(
        (() => {
            axios.get(productApi)
                .then((res) => { setProductInfo(res.data) })
                .catch((error) => { console.log(error.message) })

        }), [id])

    return (productInfo) && <div>
        <img src={productInfo.image} alt={productInfo.title} />
        <p>{productInfo.category}</p>
        <p>{productInfo.description}</p>
        <p>{productInfo.price}</p>
        <p>{productInfo.rating.rate}</p>

        <Link to="/ProductsListPage">Torna alla lista</Link>
        <Link to={`/ProductsListPage/${Number(id) - 1}`}>Prodotto precedente</Link>
        <Link to={`/ProductsListPage/${Number(id) + 1}`}>Prodotto successivo</Link>
    </div>

}

export default ProductPage

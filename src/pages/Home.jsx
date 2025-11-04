import {useState } from "react"
import ProductList from "../components/ProductList"
import { products } from "../data/products"
import ProductDetail from "./ProductDetail"


export default function Home(){
    const [selected, setSelected] = useState(null)

    return (
        <div style={{ padding: "20px"}}>
            <h1>Shop our Best African Foods</h1>
            {selected ? (
                <ProductDetail product={selected} onBack={() => setSelected(null)} />
            ) : (
                <ProductList products={products} onSelect={setSelected} />
            )}
        </div>
    )
}
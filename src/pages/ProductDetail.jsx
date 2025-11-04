export default function ProductDetail({product, onBack}) {
    return(
        <div style = {{ padding: "20px"}}>
            <button onClick={onBack}>Back</button>
            <h2>{product.name}</h2>
            <img src = {product.image}
                alt={product.name}
                style={{width: "300px", borderRadius:"10px"}}/>
            <p>{product.description}</p>
            <p style={{fontWeight: "bold"}}>${product.price}</p>
            <button>Add to Cart</button>
        </div>
    )
}
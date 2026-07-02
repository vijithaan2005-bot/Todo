import React from 'react'
import {useParams} from 'react-router-dom'
const ProductView =({sweets})=>{
    let {productId}=useParams()
    const product=sweets.find((sweet)=>sweet.id===productId)
    if (!product){
        return <h2>Product not found!</h2>
    }
    return(
        <div>
            <h2>{product.name}</h2>
            <p>Price:{product.price}</p>
            <p>Description:{product.description}</p>
        </div>
    )
}

export default ProductView
import {Link}from 'react-router-dom'
import React,{useContext} from 'react'
import { Context } from './Context'
const ProductList=({sweets})=>{
    
    return(
        <div>
            <div style={{display:'flex',gap:'20px'}}>
                {sweets.map((sweet)=>(
                    <div key={sweet.id} style={{border:'1px solid red', padding:'10px'}}>
                        <h3>{sweet.name}</h3>
                        <p>Price:{sweet.price}</p>
                        <Link to={`/product/${sweet.id}`}>View Details</Link>
                        
                        
                </div>
                ))}
            </div>
        </div>
    )
}

export default ProductList
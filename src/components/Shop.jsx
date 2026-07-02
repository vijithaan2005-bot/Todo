import React,{useContext} from 'react'
import { Context } from './Context'
const Shop=()=>{
    const {cart,toggleCart}=useContext(Context)
    const products=[
        {id:'1', name:'potato'},
        {id:'2', name:'Tomato'},
        {id:'3', name:'Orange'},
        {id:'4', name:'Apple'},
    ]
    return(
        <div>
            <h2>Shop</h2>
            {products.map((product)=>{
                const isInCart=cart.some((item)=>item.id===product.id)
                return(
                    <div key={product.id}>
                        <span>{product.name}</span>
                        <button onClick={()=>toggleCart(product)}>
                            {isInCart? 'Remove' :'Add'}
                        </button>
                    </div>
                )
            })}
        </div>
    )
}

export default Shop
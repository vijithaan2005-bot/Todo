import React,{ useContext } from "react"
import { Context } from "./Context"
const Cart=()=>{
    const {cart}=useContext(Context)
    return(
        <div>
            <h2>Cart</h2>
            {cart.length>0?(
                cart.map((item)=><p key={item.id}>
                    {item.name}</p>)):(<p> Cart is empty</p>)
            }
        </div>
    )
}


export default Cart
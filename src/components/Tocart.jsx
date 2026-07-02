import React,{useState} from 'react'
import Cart from './components/Cart'

import { Context } from './components/Context'
function ToCart(){
  const [cart,setCart]=useState([])
  const toggleCart=(product)=>{
    setCart ((prevCart)=>{
      const isInCart=prevCart.find((item)=>item.id===product.id)
      if (isInCart){
        return prevCart.filter((item)=>item.id!==product.id)
      }
      else{
        return[...prevCart,product]
      }
    })
  }
  return(
    <div>
      <Context.Provider value={{cart,toggleCart}}>
        <Themecart></Themecart>
        <Cart></Cart>
      </Context.Provider>
    </div>
  )
}




export default ToCart
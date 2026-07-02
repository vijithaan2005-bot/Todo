import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import ProductList from './ProductList'
import ProductView from './ProductView'
import Cart from './Cart'
import { Context } from './Context'
const sweets = [
  { id: '1', name: 'Chocolate cake', price: '$10', description: 'A delicious chocolate cake topped with choco chips.' },
  { id: '2', name: 'Strawberry tart', price: '$8', description: 'Fresh strawberry tart with creamy custard.' },
  { id: '3', name: 'Gulab jamun', price: '$5', description: 'Soft and juicy gulab jamun dipped in sugar syrup.' },
]
const Themecart = () => {
  const [cart, setCart] = useState([])
  const toggleCart = (products) => {
    setCart((prevCart) => {
      const isInCart = prevCart.find((item) => item.id === product.id)
      if (isInCart) {
        return prevCart.filter((item) => item.id !== product.id)
      }
      else {
        return [...prevCart, products]
      }
    })
    {sweets.map((products)=>{
                const isInCart=cart.some((item)=>item.id===products.id)
                return(
                    <div key={products.id}>
                        <span>{products.name}</span>
                        <button onClick={()=>toggleCart(products)}>
                            {isInCart? 'Remove' :'Add'}
                        </button>
                    </div>
                )
            })}
  }
  
                        
  return (
    <Context.Provider value={{ cart, toggleCart }}>
      <Router>
      <ul>
        <li><Link to="/">product list </Link></li>
        <li><Link to="/product/:productId">product view </Link></li>
        
        <li><Link to="/cart">cart </Link></li>
      </ul>
        <Routes>
          <Route path='/' element={<ProductList sweets={sweets} />} />
          <Route path='/product/:productId' element={<ProductView sweets={sweets} />} />
         
          <Route path='/cart' element={<Cart />} />

        </Routes>
      </Router>
    </Context.Provider>
    
  )
}


export default Themecart
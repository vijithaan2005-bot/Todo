import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import ProductList from './components/ProductList'
import ProductView from './components/ProductView'
const sweets=[
  {id:'1', name:'Chocolate cake', price:'$10', description:'A delicious chocolate cake topped with choco chips.'},
   {id:'2', name:'Strawberry tart', price:'$8', description:'Fresh strawberry tart with creamy custard.'},
    {id:'3', name:'Gulab jamun', price:'$5', description:'Soft and juicy gulab jamun dipped in sugar syrup.'},
]
const Params=()=>{
  return(
    <Router>
      <Routes>
        <Route path='/' element={<ProductList sweets={sweets}/>}/>
        <Route path='/product/:productId' element={<ProductView sweets={sweets}/>}/>
      </Routes>
    </Router>
  )
}

export default Params
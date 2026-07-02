// import React,{useState} from 'react'

// function Counter() {
//     const [count,setCount]=useState(0)
//   return (
//     <div>
//         <p>Count:{count}</p>
//         <button onClick={() => setCount(count+1)}>Increment</button>
//     </div>
//   )
// }

// export default Counter

import React from 'react'
import {useSelector,useDispatch} from  'react-redux'
import { increment,decrement,reset } from './Slice/counterSlice'
function Counter() {
  const count=useSelector((state)=>state.counter.value)
  const dispatch=useDispatch()
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  )
}

export default Counter
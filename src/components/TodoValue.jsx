import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { deleteValue } from './Slice/todoSlice'
import { useDispatch } from 'react-redux'
import del from '../assets/remove.png'
import { addValue } from './Slice/todoSlice'
import add from '../assets/addd.png'

function TodoValue() {
 const todo = useSelector((state) => state.todo)
 const dispatch = useDispatch()
 function delete1(index) {
  dispatch(deleteValue(index))
 }
 const [input, setInput] = useState('')

 function handleClick() {
  if (input) {
   dispatch(addValue(input))
   setInput('')
  }
 }
 return (
  <div className=''>
   <div className='flex flex-col justify-center items-center  mt-10 '>
    <div className='border border-pink-700  rounded-2xl  p-5 shadow shadow-blue-800 h-full'>
     <h1 className='font-serif text-green-800 text-center text-2xl '>My Todo 🧾</h1>

     <input type='text' value={input} onChange={(e) => setInput(e.target.value)} className='border border-pink-200 text-pink-900 rounded-full mt-5 font-serif text-center  shadow shadow-green-500  focus:outline-pink-300' />
     <button onClick={handleClick} className='focus:outline-white' ><img src={add} alt="" className='mx-5 w-7 h-7 ' /></button>

     <ul className=' mt-3 text-red-700 '>
      {todo.map((element, index) => 
      
      <li className=' w-full text-center flex items-center justify-between ' >{element}
      <button onClick={() => delete1(index)} >
       <img src={del} alt="" className=' ml-5 w-5 ' />
      </button>
      </li>)}
     </ul>
    </div>
   </div>
  </div>

 )
}

export default TodoValue
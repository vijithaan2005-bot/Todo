import React,{useState} from 'react'
import { addValue } from './Slice/todoSlice'
import {useDispatch} from 'react-redux' 
import add from '../assets/add.png'

function Todo() {
    const [input,setInput]=useState('')
    const dispatch=useDispatch()
    function handleClick(){
        if(input){
            dispatch(addValue(input))
            setInput('')
        }
    }
  return (
    <div className='flex flex-col justify-center items-center  mt-10'>
    <div className='border border-green-300  rounded-2xl h-150 p-5'>
      <h1 className='font-serif text-orange-800 text-center text-2xl'>My Todo</h1>
      
      <input type='text' value={input} onChange={(e)=>setInput(e.target.value)} className='border border-orange-200 rounded-full mt-5 '/>
    <button onClick={handleClick}><img src={add} alt=""  className='mx-5 '/></button></div>
    </div>
  )
}

export default Todo
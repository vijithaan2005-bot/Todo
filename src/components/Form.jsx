import React,{useState} from 'react'

function Form() {
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[address,setAddress]=useState('')
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log('name',name)
        console.log('email',email)
        console.log('address',address)
    }
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="">Enter your name</label>
        <input type="text"  onChange={(e)=>setName(e.target.value)}/>
        <br />
        <label htmlFor="">Enter your email</label>
        <input type="text" onChange={(e)=>setEmail(e.target.value)} />
        <br />
        <label htmlFor="">Enter your address</label>
        <input type="text" onChange={(e)=>setAddress(e.target.value)} />
        <br />
        <input type="submit" value="Submit" />
    </form>
  )
}

export default Form
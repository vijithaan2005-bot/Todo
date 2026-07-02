// COUNTER

// import React,{useState} from 'react'

// function App() {
//     const [count,setCount]=useState(true)
//   return (
//     <div>

//         <button onClick={() => setCount(!count)} style={{background:count? 'red':'blue'}}>{count? 'ON' : 'OFF'}</button>

//     </div>
//   )
// }


// export default App

// FORM

// import React,{useState} from 'react'
// function App() {
//     const[name,setName]=useState('')
//     const[email,setEmail]=useState('')
//     const[address,setAddress]=useState('')
//     const handleSubmit=(e)=>{
//         e.preventDefault()
//         console.log('name',name)
//         console.log('email',email)
//         console.log('address',address)
//     }
//   return (
//     <form onSubmit={handleSubmit}>
//         <label htmlFor="">Enter your name</label>
//         <input type="text"  onChange={(e)=>setName(e.target.value)}/>
//         <br />
//         <label htmlFor="">Enter your email</label>
//         <input type="text" onChange={(e)=>setEmail(e.target.value)} />
//         <br />
//         <label htmlFor="">Enter your address</label>
//         <input type="text" onChange={(e)=>setAddress(e.target.value)} />
//         <br />
//         <input type="submit" value="Submit" />
//     </form>
//   )
// }

// export default App
// SEARCH

// import React,{useState} from 'react'

// function App() {
//   const data=[
//     {name:'Asha', course:'fullstack', age:20},
//     {name:'Nivi', course:'python', age:19},
//     {name:'Selina', course:'mern stack', age:21}
//   ]
//   const [search,setSearch]=useState('')
//   function handleSearch(e){
// setSearch(e.target.value)
//   }
//   const filterData=data.filter((element)=>element.name.toLowerCase().includes(search.toLowerCase()) || element.course.toLowerCase().includes(search.toLowerCase()) || element.age.toString().includes(search)
// )
//   return (
//     <div>
//       <input type="text" placeholder='search' value={search} onChange={handleSearch} />
//       <table>
//         <thead>
//           <tr>
//             <th>name</th>
//             <th>course</th>
//             <th>age</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filterData.length >0?(filterData.map(element =>(<tr>
//             <td>{element.name}</td>
//             <td>{element.course}</td>
//             <td>{element.age}</td>
//           </tr>

//           ))):(<tr>
//             <td colSpan={4} style={{textAlign:'center'}}>
//               no match found
//             </td>
//           </tr>)}
//         </tbody>
//       </table>
//     </div>
//   )
// }

// export default App

// import React,{useState} from 'react'
// import Userlogin from './components/Userlogin'
//  import { BrowserRouter as Router,Routes,Route,Link, useNavigate } from 'react-router-dom'
// function App(){
//     const[Ussers,setUssers]=useState({username:'',password:''})
//     const[errorMessage,setErrorMessage]=useState('')
//    const handleChange=(e)=>{
//     const{name,value}=e.target
//     setUssers(prev=>({...prev,[name]:value}))
//   }
//   const handleRegister=()=>{
//     const users=JSON.parse(localStorage.getItem('users')) || []
//     if(users.find(user=>user.username===Ussers.username)){
//       setErrorMessage('User already Exists!')
//       return
//     }
//     users.push({username:Ussers.username, password:Ussers.password})
//     localStorage.setItem('users',JSON.stringify(users))
//     setUssers({username:'',password:''})
//     setErrorMessage('Registration Successful')
//    }
// return(
//   <div>
//     <Router>
//     <h2>REGISTER</h2>
//     <input type="text" name='username'  placeholder='Username' value={Ussers.username} onChange={handleChange}/><br /><br />
//     <input type="text" name="password" placeholder='Password' value={Ussers.password} onChange={handleChange} /><br /><br />
//     <button onClick={handleRegister}>REGISTER</button>
//     {errorMessage && <p style={{color:'red'}}>{errorMessage}</p>}
//         <nav>
//             <ul>
//                 <li><Link to='/login'>Login</Link></li>
//             </ul>
//         </nav>
//         <Routes>
//             <Route path='/login' element={<Userlogin/>}></Route>
//         </Routes>
//     </Router>
//   </div>
// )
// }

// export default App

// API

// import React, { useEffect, useState } from 'react'


// function App() {
//   const [values, setValues] = useState([])
//   const [newName, setNewName] = useState('')
//   const [newEmail, setNewEmail] = useState('')
//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/users/')
//       .then(response => response.json())
//       .then(data => setValues(data))
//       .catch(error => console.log(error, 'some error'))
//   }, [])
//   function add() {
//     const name = newName
//     const email = newEmail
//     if (name && email) {
//       fetch('https://jsonplaceholder.typicode.com/users/',
//         {
//           method: 'POST',
//           body: JSON.stringify({ name, email }),
//           headers: { 'Content-Type': 'application/json;charset=UTF-8' }
//         }


//       ).then((res) => res.json())
//         .then(data1 => {
//           setValues([...values, data1])
//         })
//     }
//   }
//     function handleChange(id, value) {
//       setValues(prev => prev.map(user => user.id === id ? { ...user, email: value } : user))
//     }
//     function updateEmail(id) {
//       const userEmail = values.find(element => element.id === id)
//       console.log('updating user:', userEmail)
//       fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
//         {
//           method: 'PUT',
//           body: JSON.stringify(userEmail),
//           headers: { 'Content-Type': 'application/json;charset=UTF-8' }
//         })
//         .then((res) => res.json())
//         .then(data => {
//           console.log('updatedUser:', data)
//         })
//         .catch(error => console.log(error))
//     }
//     function deleteUser(id) {
//       fetch(`https://jsonplaceholder.typicode.com/users/ ${id}`,
//         { method: 'DELETE' })
//         .then(() => {
//           setValues(elements => elements.filter(element => element.id !== id))
//         })
//         .catch(error => console.log(error))
//     }
//     return (
//       <div>
//         <table>
//           <thead>
//             <tr>
//               <th>Id</th>
//               <th>Name</th>
//               <th>Email</th>
//             </tr>
//           </thead>
//           <tbody>
//             {values.map((element) => (
//               <tr key={element.id}>
//                 <td>{element.id}</td>
//                 <td>{element.name}</td>
//                 <td><input type="text" value={element.email} onChange={e => handleChange(element.id, e.target.value)} /></td>
//                 <td><button onClick={() => updateEmail(element.id)}>Update</button></td>
//                 <td><button onClick={() => deleteUser(element.id)}>Delete</button></td>
//               </tr>
//             ))}
//             <tr>
//               <td></td>
//               <td><input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} /></td>
//               <td><input type="text" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} /></td>
//               <td><button onClick={add}>Add</button></td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     )
//   }
//   export default App


//  Axios

// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// function App() {
//   const [values, setValues] = useState([])
//   const [newName, setNewName] = useState('')
//   const [newEmail, setNewEmail] = useState('')
//   useEffect(() => {
//     axios.get('https://jsonplaceholder.typicode.com/users/')
//       .then(response => setValues(response.data))
      
//       .catch(error => console.log(error, 'some error'))
//   }, [])
//   function add() {
//     const name = newName
//     const email = newEmail
//     if (name && email) {
//       axios.post('https://jsonplaceholder.typicode.com/users/',{name,email})
//         .then(response=>{
//           setValues([...values,response.data])
//           setNewName('')
//           setNewEmail('')
//         })

//        .catch(error=>console.log('error fetching',error))
      
//     }
//   }
//     function handleChange(id, value) {
//       setValues(prev => prev.map(user => user.id === id ? { ...user, email: value } : user))
//     }
//     function updateEmail(id) {
//       const userEmail = values.find(element => element.id === id)
//       if(userEmail){
//         axios.put(`https://jsonplaceholder.typicode.com/users/ ${id}`)
//         .then(()=>{
//           console.log('User updated:',userEmail)
//         })
//         .catch(error=>console.log(error))
//       }
//     }
//     function deleteUser(id) {
//       axios.delete(`https://jsonplaceholder.typicode.com/users/ ${id}`)
        
//         .then(() => {
//           setValues(elements => elements.filter(element => element.id !== id))
//         })
//         .catch(error => console.log(error))
//     }
//     return (
//       <div>
//         <table>
//           <thead>
//             <tr>
//               <th>Id</th>
//               <th>Name</th>
//               <th>Email</th>
              
//             </tr>
//           </thead>
//           <tbody>
//             {values.map((element) => (
//               <tr key={element.id}>
//                 <td>{element.id}</td>
//                 <td>{element.name}</td>
//                 <td><input type="text" value={element.email} onChange={e => handleChange(element.id, e.target.value)} /></td>
//                 <td><button onClick={() => updateEmail(element.id)}>Update</button></td>
//                 <td><button onClick={() => deleteUser(element.id)}>Delete</button></td>
//               </tr>
//             ))}
//             <tr>
//               <td></td>
//               <td><input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} /></td>
//               <td><input type="text" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} /></td>
//               <td><button onClick={add}>Add</button></td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     )
//   }
//   export default App

// JSON SERVER

// import React,{useEffect,useState} from "react";


// function App() {
//  const[users,setUsers]=useState([])
//  const[name,setName]=useState('')
//  const[age,setAge]=useState('')
//  const[editId,setEditId]=useState(null)
//  const API='http://localhost:3005/users'
//  const fetchUsers=async()=>{
//   const res=await fetch(API)
//   const data=await res.json()
//   setUsers(data)
//  }
//  useEffect(()=>{
//   fetchUsers()
//  },[])
//  const handleSubmit=async(e)=>{
//   e.preventDefault();
//   if(editId){
//     await fetch(`${API}/${editId}`,{
//       method:'PUT',
//       headers:{'Content-Type':'application/json'},
//       body:JSON.stringify({name,age})
//     })
//     setEditId(null)
//   }else{
//     await fetch(API,{
//       method:'POST',
//       headers:{'Content-Type':'application/json'},
//       body:JSON.stringify({name,age})
//   })
//  }
//  setName('')
//  setAge('')
//  fetchUsers();
//  }
// const handleEdit=(user)=>{
//   setName(user.name)
//   setAge(user.age)
//   setEditId(user.id)
// }
// const handleDelete=async(id)=>{
//   await fetch(`${API}/${id}`,{
//     method:'DELETE'
//   })
//   fetchUsers()
// }
// return(
//   <div style={{padding:'20px'}}>
//     <h2>React JSON</h2>
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="Name"  value={name} onChange={(e)=>setName(e.target.value)}required/>
//       <input type="number" placeholder="Age"  value={age} onChange={(e)=>setAge(e.target.value)}required/>
//       <button type="submit">{editId ?'Update':'Add'}</button>
//     </form>
//     <ul>
//       {users.map((user)=>(
//         <li key={user.id}>
//           {user.name}-{user.age}
//           <button onClick={()=>handleEdit(user)}>Edit</button>
//           <button onClick={()=>handleDelete(user.id)}>Delete</button>
//         </li>
//       ))}
//     </ul>
//   </div>
// )
// }
// export default App




// import {Provider} from 'react-redux'
// import { store } from './components/Store'
// import Counter from './components/Counter'
// function App(){
//   return(
//     <Provider store={store}>
//       <Counter/>
//     </Provider>
//   )
// }
// export default App

import {Provider} from 'react-redux'
import { store } from './components/Store'
import Todo from './components/Todo'
import TodoValue from './components/TodoValue'
function App(){
  return(
    <Provider store={store}>
      
      <TodoValue/>
      <todo/>
      
    </Provider>
  )
}
export default App

// import {Provider} from 'react-redux'
// import { store } from './components/Store'

// import BlogList from './components/BlogList'
// function App(){
//   return(
//     <Provider store={store}>
      
//       <BlogList/>
      
//     </Provider>
//   )
// }
// export default App
// import React,{useState} from 'react'
// import {useNavigate} from 'react-router-dom'

// const Navigate=()=>{
//     const[username,setUsername]=useState('')
//     const navigate=useNavigate()
//     const handleLogin=(e)=>{
//         e.preventDefault()
//         if (username){
//             navigate('/')
//         }
//     }
//     return(
//         <div>
//             <h1>Login Page</h1>
//             <form onSubmit={handleLogin}>
//                 <input type="text" placeholder='Username' value={username} onChange={(e)=>setUsername(e.target.value)} />
//                 <button type='submit'>Login</button>
//             </form>
//         </div>
//     )
// }

// export default Navigate

// import React,{useState} from 'react'
// import {useNavigate} from 'react-router-dom'


// const App=()=>{
//     const[username,setUsername]=useState('')
//     const navigate=useNavigate()
//     const handleLogin=(e)=>{
//         e.preventDefault()
//         if (username){
//             navigate('/')
//         }
//     }
//     return(
//         <div>
//             <h1>Login Page</h1>
//             <form onSubmit={handleLogin}>
//                 <input type="text" placeholder='Username' value={username} onChange={(e)=>setUsername(e.target.value)} />
//                 <button type='submit'>Login</button>
//             </form>
//             <Router>
//                 <ul>
//                     <li><Link to='/'>Login</Link></li>
//                 </ul>
//                 <Routes>
//                     <Route path='/' element={<Login/>}></Route>
//                 </Routes>
//             </Router>
//         </div>
//     )
// }

// export default App


LOGIn


import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
function App(){
  const navigate=useNavigate()
  const[Ussers,setUssers]=useState({username:'',password:''})
  const[errorMessage,setErrorMessage]=useState('')
  const handleChange=(e)=>{
    const{name,value}=e.target
    setUssers(prev=>({...prev,[name]:value}))
  }
  const handleLogin=()=>{
    const users=JSON.parse(localStorage.getItem('users')) || []
    if(users.find(user=>user.username===users.username && user.password===users.password)){
      setErrorMessage('Login Successfully!')
      return
    }
    else{
        setErrorMessage('Enter the username and password correctly')
    }
    
    
    
  }
return(
  <div>
    <h2>Login</h2>
    <input type="text" name='username'  placeholder='Username' value={Ussers.username} onChange={handleChange}/><br /><br />
    <input type="text" name="password" placeholder='Password' value={Ussers.password} onChange={handleChange} /><br /><br />
    <button onClick={handleLogin}>Login</button>
    {errorMessage && <p style={{color:'blue'}}>{errorMessage}</p>}
  </div>  
)
}

export default App

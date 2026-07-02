import React,{useState} from 'react'

function Userlogin(){
  
  const[Ussers,setUssers]=useState({username:'',password:''})
  const[errorMessage,setErrorMessage]=useState('')
  const handleChange=(e)=>{
    const{name,value}=e.target
    setUssers(prev=>({...prev,[name]:value}))
  }
  const handleLogin=()=>{
    const users=JSON.parse(localStorage.getItem('users')) || []
    if(users.find(user=>user.username===Ussers.username && user.password===Ussers.password)){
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

export default Userlogin
import React, { useState } from 'react'

const Login = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [nameerror, setNameError] = useState('')
  const handleOnchangeName = (e) =>{
    setName(e.target.value)
  }

   const handleOnchangeEmail = (e) =>{
    setEmail(e.target.value)
  }

  const handleNameError = () => {
    if(!name){
      setNameError("Enter Name")
    }else{
      setNameError('')
    }
  }

  console.log(name)

  return (
    <div style={{ width: "100%", display: 'flex', flexDirection: 'column', gap:'10px' }}>
      <div style={{display:'flex', flexDirection:'column'}}>
        <label style={{ textAlign: 'justify' }}>Name</label>
        <input type="text" 
        placeholder='enter full name.' 
        value={name} 
        onChange={handleOnchangeName}
        onError={handleNameError}
        />
        <span style={{color:"red"}}>{nameerror}</span>
      </div>
      <div style={{display:'flex', flexDirection:'column'}}>
        <label style={{ textAlign: 'justify' }}>Email</label>
        <input 
        type="email" 
        placeholder='enter email.' 
        value={email}
        onChange={handleOnchangeEmail}
        />
      </div>

      <button style={{backgroundColor:"red"}}>Next</button>
    </div>
  )
}

export default Login
import React from 'react'
import { useState,useEffect } from 'react'

const App = () => {

const [input,setInput] = useState({
  name:"",
  age:"",
  email:"",
  contactNo:"",
  imageUrl:""
})

console.log(input)



const handlechange = (e) => {
  const name = e.target.id
  const value = e.target.value
  setInput({...input, [name]:value})
}

  return (
    <div><form action="">
      <input type="text" id='name'placeholder='type your name' onChange={handlechange}/>
      <br />
      <br />
      <input type="email" id='email' placeholder='type your email'onChange={handlechange}/>
      <br />
      <br />
      <input type="number" id='age'placeholder='type your age' onChange={handlechange}/>
      <br />
      <br />
      <input type="tel" id='contactNo' placeholder='type your contact number'onChange={handlechange}/>
      <br />
      <br />
      <input type="url" id='imageUrl' placeholder='enter the URL of the image' onChange={handlechange}/>
      <br />
      <br />

      </form></div>
  )
}

export default App
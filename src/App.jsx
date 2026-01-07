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

const [users,Setusers] = useState([])




const handlechange = (e) => {
  const name = e.target.id
  const value = e.target.value
  setInput((currInput)=>
    {
      return {...currInput, 
      [name]:value}
    })
}

const addBtn = (e) => {
  e.preventDefault();
if(!input.name||!input.age||!input.email||!input.contactNo||!input.imageUrl)
{
  alert("Fill all the Input Fields")
  return;
}


Setusers((currUsers) => {
  return [...currUsers,input]
})

setInput({
  name:"",
  age:"",
  email:"",
  contactNo:"",
  imageUrl:""
})
}

console.log("Users :",users)

  return (
    <div><form action="">
      <input type="text" id='name'placeholder='type your name' value={input.name} onChange={handlechange}/>
      <br />
      <br />
      <input type="email" id='email' placeholder='type your email'value={input.email} onChange={handlechange}/>
      <br />
      <br />
      <input type="number" id='age'placeholder='type your age' value={input.age} onChange={handlechange}/>
      <br />
      <br />
      <input type="tel" id='contactNo' placeholder='type your contact number'value={input.contactNo} onChange={handlechange}/>
      <br />
      <br />
      <input type="url" id='imageUrl' placeholder='enter the URL of the image' value={input.imageUrl} onChange={handlechange}/>
      <br />
      <br />
      <button onClick={addBtn}>Add Info</button>

      </form></div>
  )
}

export default App
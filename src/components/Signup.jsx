import React, { useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar'
import './Signup.css';
import { redirect } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Signup() {

  const [credentials, setCredentials] = useState({})
  const navigate = useNavigate()

  function handlesubmit(e) {
    e.preventDefault()
    console.log(credentials)
    let pat_data = {
      ...credentials,
      role: "patient"

    }

    console.log(pat_data);

    axios.post("http://127.0.0.1:8000/authapp/signup/", { ...credentials, role: "patient" })
      .then(res => {
        console.log(res.data)
        alert("Signup Successfull")
        navigate('/login')
      })
      .catch(err => {
        console.error(err)
        alert("Signup Failed")
      })
  }

  function handlechange(e) {
    setCredentials({ ...credentials, [e.target.name]: e.target.value })
  }

  return (
    <div>
      <Navbar />
      <div className="signup-container">
        <div className="signup-card">
          <h2>Create Account</h2>
          <form className="signup-form" onSubmit={handlesubmit}>
            <input type="text" name="username" placeholder="Enter Username" onChange={handlechange} />
            <input type="text" name="role" value="Patient" onChange={handlechange} disabled />
            <input type="email" name="email" placeholder="Enter Your Email" onChange={handlechange} />
            <input type="password" name="password" placeholder="Enter Password" onChange={handlechange} />
            <button className="signup-btn">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup

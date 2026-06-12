import React, { useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar'
import './Login.css'
import { useNavigate } from 'react-router-dom'

function Login() {

    const [details, setDetails] = useState({})

    const [login, setLogin] = useState({})
    const navigate = useNavigate()


    function handlesubmit(e) {
        e.preventDefault()
        axios.post('http://127.0.0.1:8000/authapp/login/', details)
            .then(res => {
                console.log(res.data)
                if (res.data.role == "patient") {
                    alert(res.data.message)
                    localStorage.setItem("user",JSON.stringify(res.data))/
                    navigate('/patient_dashboard')
                }
                else if (res.data.role == "doctor"){
                    alert(res.data.message)
                    localStorage.setItem("user",JSON.stringify(res.data))
                    navigate('/doctor_dashboard')

                }

            })
            .catch(err => {
                console.error(err)
                alert("Login Failed")
            })

    }

    function handlechange(e) {
        setDetails({ ...details, [e.target.name]: e.target.value })
    }

    return (
        <div>
            <Navbar />
            <div className="login-container">
                <form className="login-form" onSubmit={handlesubmit}>
                    <h3>Log In to Your Account</h3>
                    <input className="login-input" type="text" name="username" onChange={handlechange} placeholder="Enter your Username" />
                    <input className="login-input" type="password" name="password" onChange={handlechange} placeholder="Enter your password" />
                    <button className="login-button" type="submit">Log In</button>

                </form>
            </div>
        </div>
    )
}

export default Login

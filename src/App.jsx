import React from 'react'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import "./app.css"
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Login from './components/Login'
import Patient_Dashboard from './components/Patient_Dashboard'
import Doctor_Dashboard from './components/Doctor_Dashboard'
import Home from './components/Home'

function App() {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      <Route path='' element={<Home/>} ></Route>
      <Route path='/signup' element={<Signup/>} ></Route>
      <Route path='/login' element={<Login/>} ></Route>
      <Route path='/patient_dashboard' element={<Patient_Dashboard/>}></Route>
      {/* <Route path='/doctor_dashboard' element={<Doctor_Dashboard/>}></Route> */}
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App

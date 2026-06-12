import React from 'react';
import './Navbar.css';
import logo from "../assets/healify.png"
import Signup from './signup';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  let navigate = useNavigate()
  return (
    <nav className="navbar">
      <div>
        <img className='logo' src={logo} ></img>
      </div>
      <div className="navbar-links">
        <a href=" " className="nav-link">Home</a>
        <a href="/Signup" className="nav-link">Appointment</a>
        <a href="#services" className="nav-link">Services</a>
        <a href="#about" className="nav-link">About Us</a>
        <a href="#contact" className="nav-link">Contact Us</a>
      </div>
      <div className="navbar-auth">
        <button onClick={() => navigate("/login")} className="btn-register">
          <span className="btn-register-text">Log In</span></button>
          
        <button onClick={() => navigate("/Signup")} className="btn-register">
          <span className="btn-register-text" >Register</span></button>
          
      </div>
    </nav>
  );
};

export default Navbar;
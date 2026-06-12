import React, { useState } from 'react'
import logo from '../assets/healify.png'
import './Patient_Dashboard.css'
import Pat_pro_update from './Pat_pro_update';
import Profile from './Profile';

function Patient_Dashboard() {

    const [activePage, setActivePage] = useState("");
    let data = JSON.parse(localStorage.getItem("user"))
    console.log(data);

    return (
        <div>
            <div className="nnav">
                <div className="nav-left">
                    <h1 className="dash">Dashboard</h1>
                </div>
                <div className="nav-center">
                    <img src={logo} className="hlogo" alt="logo" />
                </div>
                <div className="nav-right">
                    <h3>{data.username}</h3>
                </div>
            </div>
            <div>
                <div>
                    <ul className="sidebar">
                        <li onClick={() => setActivePage("dashboard")}>🏠 Dashboard</li>
                        <li onClick={() => setActivePage("profile")}>👦🏻 Profile</li>
                        <li onClick={() => setActivePage("appointment")}>📅 Appointment</li>
                        <li onClick={() => setActivePage("reports")}>📄 Medical Reports</li>
                        <li onClick={() => setActivePage("pharmacy")}>💊 Pharmacy</li>
                        <li onClick={() => setActivePage("bills")}>💳 Bills</li>
                    </ul>
                </div>
                <div className="updateform">
                    {activePage === "profile" && <Profile setActivePage={setActivePage} />}
                    {activePage === "update" &&<Pat_pro_update />}
                </div>
                {/* <div className='updateform'>
                    {activePage === "dashboard" && <Pat_pro_update />}
                    {activePage === "profile" && <Profile />}
                </div> */}
            </div>
        </div>
    )
}

export default Patient_Dashboard

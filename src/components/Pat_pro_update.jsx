import React, { useEffect, useState } from 'react'
import './Pat_pro_update.css'
import axios from 'axios'

function Pat_pro_update() {

  const [pat_data, setPat_data] = useState({})
  const [patient_id, setPatient_id] = useState()

  let user_data = JSON.parse(localStorage.getItem("user"))

  function handleChange(e) {
    setPat_data({ ...pat_data, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    axios.put(`http://127.0.0.1:8000/authapp/patient_update/${user_data.id}/`,pat_data)
      .then(res => {
        console.log(res.data)
        alert(res.data.message)
      })
      .catch(err => {
        console.error(err)
        alert("Updation Failed")
      })

  }

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">Update Profile</h2>
        <form className="patient-update-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label>Date of Birth</label>
            <input type="date" name="date_of_birth" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Gender</label>
            <select name="gender" onChange={handleChange}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="field-group">
            <label>Phone Number</label>
            <input name="phone" placeholder="Enter phone number" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Blood Group</label>
            <select name="blood_group" onChange={handleChange}>
              <option value="">Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
          <div className="field-group full-width">
            <label>Address</label>
            <textarea name="address" placeholder="Enter address" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Height (cm)</label>
            <input type="number" name="height_cm" placeholder="Height" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Weight (kg)</label>
            <input type="number" name="weight_kg" placeholder="Weight" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Emergency Contact Name</label>
            <input name="emergency_contact_name" placeholder="Contact name" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Emergency Contact Phone</label>
            <input name="emergency_contact_phone" placeholder="Contact phone" onChange={handleChange} />
          </div>
          <div className="field-group">
            <label>Allergies</label>
            <textarea name="allergies" placeholder="Mention allergies" onChange={handleChange}/>
          </div>

          <div className="field-group">
            <label>Chronic Diseases</label>
            <textarea name="chronic_diseases" placeholder="Mention chronic diseases" onChange={handleChange}/>
          </div>
          <button type="submit" className="update-btn">Save Changes</button>
        </form>
      </div>
    </div>
  )
}

export default Pat_pro_update

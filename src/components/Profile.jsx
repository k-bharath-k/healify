import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Profile.css'

function Profile({ setActivePage }) {

    const [patient_data, setPatient_data] = useState({})
    const user_data = JSON.parse(localStorage.getItem("user"))

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/authapp/patient_update/${user_data.id}/`)
            .then((res) => {
                console.log(res.data)
                setPatient_data(res.data)
            })
    }, [])

    return (
        <div className="zx_profile_wrapper_pqr">
        <div className="zx_profile_card_xyz">

            <form className="zx_profile_form_qwe">
                
                <div className="zx_field_box_asd">
                    <label>Username</label>
                    <input type="text" disabled value={user_data.username} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Date of Birth</label>
                    <input type="date" disabled value={patient_data.date_of_birth} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Gender</label>
                    <input type="text" disabled value={patient_data.gender} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Phone Number</label>
                    <input type="number" disabled value={patient_data.phone} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Blood Group</label>
                    <input type="text" disabled value={patient_data.blood_group} />
                </div>

                <div className="zx_field_box_asd zx_full_row_mno">
                    <label>Address</label>
                    <textarea disabled value={patient_data.address} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Height (cm)</label>
                    <input type="number" disabled value={patient_data.height_cm} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Weight (kg)</label>
                    <input type="number" disabled value={patient_data.weight_kg} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Emergency Contact Name</label>
                    <input type="text" disabled value={patient_data.emergency_contact_name} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Emergency Contact Phone</label>
                    <input type="number" disabled value={patient_data.emergency_contact_phone} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Allergies</label>
                    <textarea disabled value={patient_data.allergies} />
                </div>

                <div className="zx_field_box_asd">
                    <label>Chronic Diseases</label>
                    <textarea disabled value={patient_data.chronic_diseases} />
                </div>

                <button
                    type="button"
                    onClick={() => setActivePage("update")}
                    className="zx_update_btn_klm"
                >
                    Update Profile
                </button>

            </form>

        </div>
    </div>
    )
}

export default Profile
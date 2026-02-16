import React from 'react'
import "./DoctorCard.css";
import doctorsData from "../DoctorsData.js";
import { useNavigate } from "react-router-dom";


function DoctorCard() {

  const navigate = useNavigate();

  const DoctorPage = ()=>{
    navigate("/Doctors");
  }

  const DoctorInfo =()=>{
    navigate("/doctorinfo")

  }
  return (
    <>
      <div className='MainBox'>
        <div className='top'>
          <h3>Top Doctor to Book</h3>
          <p>Simply browse through our extensive list of trusted doctors</p>
        </div>


        <div className="CardDiv">
  {doctorsData.slice(0, 10).map((doc) => (
    <div
      className="card1"
      key={doc.id}
      onClick={() => navigate("/doctorinfo", { state: doc })}   // ⭐ PASS DOCTOR
    >
      <img src={doc.img} alt={doc.name} />

      <p>
        <span style={{ color: doc.available ? "green" : "red" }}>
          {doc.available ? "Available" : "Not Available"}
        </span>
      </p>

      <h5>{doc.name}</h5>
      <p>{doc.specialization}</p>
    </div>
  ))}
</div>


      <button className="more-btn" onClick={DoctorPage}>More</button>

      </div>

    </>
  )
}

export default DoctorCard

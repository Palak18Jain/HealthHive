import React, { useState } from 'react'
import "./DoctorSection.css"
import Footer from '../Shared/Footer'
import Navbar from '../Shared/NavBar'
import doctorsData from "../DoctorsData.js";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function DoctorSection() {
  const navigate = useNavigate();

  const location = useLocation();

  const [selectedSpec, setSelectedSpec] = useState(
    location.state?.spec || "All"
  );


  const filteredDoctors =
    selectedSpec === "All"
      ? doctorsData
      : doctorsData.filter(
        (doc) => doc.specialization === selectedSpec
      );

  const specializations = [
    "All",
    ...new Set(doctorsData.map(doc => doc.specialization))
  ];

  return (
    <>
      <Navbar />


      <div className="DoctorSectionWrapper">

        <div className="leftside">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpec(spec)}
              className={selectedSpec === spec ? "active" : ""}
            >
              {spec === "All" ? "All Doctors" : spec}
            </button>
          ))}
        </div>

        {/* 👇 ONLY THIS ADDED */}
        <select
          className="mobileDropdown"
          value={selectedSpec}
          onChange={(e) => setSelectedSpec(e.target.value)}
        >
          {specializations.map((spec) => (
            <option key={spec} value={spec}>
              {spec === "All" ? "All Doctors" : spec}
            </option>
          ))}
        </select>

        <div className="CardDiv">
          {filteredDoctors.map((doc) => (
            <div
              className="card1"
              key={doc.id}
              onClick={() => navigate("/doctorinfo", { state: doc })}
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
      </div>

      <Footer />
    </>

  )
}

export default DoctorSection

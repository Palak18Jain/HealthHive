import React, { useState, useEffect } from "react";
import "./MyAppoinment.css";
import Navbar from "../Shared/NavBar";
import { useLocation } from "react-router-dom";

function MyAppoinment() {

  const location = useLocation();
  const bookedData = location.state;

  // Initialize from localStorage directly
  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("appointments")) || [];
  });

  // When new booking comes → append properly
  useEffect(() => {
    if (bookedData) {
      setAppointments((prevAppointments) => {
        const updated = [...prevAppointments, bookedData];
        localStorage.setItem("appointments", JSON.stringify(updated));
        return updated;
      });
    }
  }, [bookedData]);

  // Cancel Appointment
  const handleCancel = (index) => {
    setAppointments((prevAppointments) => {
      const updated = prevAppointments.filter((_, i) => i !== index);
      localStorage.setItem("appointments", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <>
      <Navbar />
      <h4>My Appointments</h4>

      <div className="maining1">

        {appointments.length === 0 && (
          <p style={{ textAlign: "center" }}>
            No appointments booked yet.
          </p>
        )}

        {appointments.map((item, index) => (
          <div className="cardbox1" key={index}>

            <div className="leftdiv1">
              <img src={item.doctor.img} alt={item.doctor.name} />
            </div>

            <div className="midbox1">
              <h5>{item.doctor.name}</h5>
              <p>{item.doctor.specialization}</p>

              <p>
                <span>Date & Time :</span> {item.day} | {item.time}
              </p>
            </div>

            <div className="rightbox1">
              <button onClick={() => handleCancel(index)}>
                Cancel Appointment
              </button>
            </div>

          </div>
        ))}

      </div>
    </>
  );
}

export default MyAppoinment;

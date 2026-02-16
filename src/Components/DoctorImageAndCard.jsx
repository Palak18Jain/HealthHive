import React, { useState } from "react";
import "./DoctorImageCard.css";
import doctorsData from "../DoctorsData.js";
import { useLocation, useNavigate } from "react-router-dom";

function DoctorImageAndCard() {

    const location = useLocation();
    const navigate = useNavigate();

    // Selected doctor (from navigation or default)
    const [selectedDoctor, setSelectedDoctor] = useState(
        location.state || doctorsData[0]
    );

    // Selected booking date & time
    const [selectedDay, setSelectedDay] = useState("MON 10");
    const [selectedTime, setSelectedTime] = useState("8:00");

    // Filter related doctors
    const relatedDoctors = doctorsData.filter(
        (doc) =>
            doc.specialization === selectedDoctor.specialization &&
            doc.id !== selectedDoctor.id
    );

    // Booking Function
    const handleBooking = () => {
        const appointmentData = {
            doctor: selectedDoctor,
            day: selectedDay,
            time: selectedTime,
        };

        navigate("/myappoinment", { state: appointmentData });
    };

    return (
        <>
            <div className="MAINDIV">

                {/* ================= TOP DOCTOR ================= */}
                <div className="firstdiv" key={selectedDoctor.id}>

                    <div className="Lefty">
                        <img src={selectedDoctor.img} alt={selectedDoctor.name} />
                    </div>

                    <div className="righty">
                        <h4>{selectedDoctor.name}</h4>

                        <p>
                            {selectedDoctor.specialization}
                            <button className="expBtn">
                                {selectedDoctor.experience} years
                            </button>
                        </p>

                        <p><span>About</span></p>
                        <p>{selectedDoctor.about}</p>

                        <p>
                            Appointment fee: <span>${selectedDoctor.fee}</span>
                        </p>
                    </div>
                </div>


                {/* ================= BOOKING SECTION ================= */}
                <div className="middlediv">
                    <p>Booking slots</p>

                    {/* Days */}
                    <div className="daysRow">
                        {["MON 10", "TUE 11", "WED 12", "THU 13", "FRI 14", "SAT 15", "SUN 16"]
                            .map((day) => (
                                <div
                                    key={day}
                                    className={`daydiv ${selectedDay === day ? "active" : ""}`}
                                    onClick={() => setSelectedDay(day)}
                                >
                                    {day.split(" ")[0]} <br />
                                    {day.split(" ")[1]}
                                </div>
                            ))}
                    </div>

                    {/* Time */}
                    <div className="timeRow">
                        {["8:00", "9:30", "10:30", "11:30", "1:00"]
                            .map((time) => (
                                <div
                                    key={time}
                                    className={`timediv ${selectedTime === time ? "active" : ""}`}
                                    onClick={() => setSelectedTime(time)}
                                >
                                    {time}
                                </div>
                            ))}
                    </div>

                    <button onClick={handleBooking}>
                        Book an appointment
                    </button>
                </div>


                {/* ================= RELATED DOCTORS ================= */}
                <div className="downdiv">
                    <h4>Related Doctors</h4>
                    <p>
                        Simply click on any doctor to view details and book appointment.
                    </p>

                    <div className="CardDiv">
                        {relatedDoctors.map((doc) => (
                            <div
                                className="card1"
                                key={doc.id}
                                onClick={() => setSelectedDoctor(doc)}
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

            </div>
        </>
    );
}

export default DoctorImageAndCard;

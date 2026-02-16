
 import React from 'react'
 import "./BookAppoinment.css"
  import { useNavigate } from "react-router-dom";

 function BookAppoinment() {
  const navigate = useNavigate();
  const handleLogin = () => {
    const isLoggedIn=localStorage.getItem("isLoggedIn")
        if(isLoggedIn){
          navigate("/createaccount");
        }else{
           navigate("/createaccount");
        }
        
          
               };

   return (
     <>
      <div className="MainDiv1">
    <div className="left0">
      <h3>Book Appointment</h3>
      <h4>With 100+ Trusted Doctors</h4>
      <button className="cta-btn"  onClick={handleLogin}>Create account</button>
    </div>

    <div className="right">
      <img
        src="https://www.pngitem.com/pimgs/m/9-92375_female-doctor-transparent-background-hd-png-download.png"
        alt="doctor"
      />
    </div>
  </div>
     </>
   )
 }
 
 export default BookAppoinment
 


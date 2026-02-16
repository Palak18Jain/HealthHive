import "./Specility.css";
import { useNavigate } from "react-router-dom";

function Specility() {
  const navigate = useNavigate();

  const handleBooking = () => {
    const islogggedIn = localStorage.getItem("isLoggedIn")

   
    if (islogggedIn) {
      navigate("/myappoinment");
    } else {
      navigate("/createaccount");
    }

  }

  return (
    <div className='MainDiv'>

      <div className='RightDiv'>
        <img src="https://cdn.prod.website-files.com/66bd394eedeb9d6ee29898c6/682f5450a046c241920c1e6f_Three%20doctors%20standing%20side%20by%20side%2C%20crossing%20their%20arms.jpg" alt="Doctors" />
      </div>

      <div className='LeftDiv'>
        <h1>Book Appointment With Trusted Doctors</h1>
        <p>
          Simply browse through our extensive list of trusted doctors,
          schedule your appointment hassle-free.
        </p>
        <button onClick={handleBooking}>Book appointment </button>
      </div>

      

    </div>
  );
}

export default Specility;

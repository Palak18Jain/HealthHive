import "./SpecilityCard.css";
import { useNavigate } from "react-router-dom";


import doctIcon1 from '../assets/icons/doctor_icon.svg'

function SpecilityCard() {
  const navigate = useNavigate();

  return (
    <div className="Main">

      {/* Top text */}
      <div className="TopDiv">
        <h3>Find by Speciality</h3>
        <p>
          Simply browse through our extensive list of trusted doctors,
          schedule your appointment hassle-free.
        </p>
      </div>

      {/* Cards */}
      <div className="BottomDiv">

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "General Physician" } })}>
          <img src={doctIcon1} alt="Doc" />
          <p>General physician</p>
        </div>

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "Gynecologist" } })}>
          <img src="https://cdn.vectorstock.com/i/1000v/56/41/obstetrician-icon-isolated-vector-47795641.jpg" alt="" />
          <p>Gynecologist</p>
        </div>

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "Dermatologist" } })}>
          <img src="https://cdn-icons-png.freepik.com/512/7974/7974323.png" alt="" />
          <p>Dermatologist</p>
        </div>

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "Pediatrician" } })}>
          <img src="https://media.istockphoto.com/id/2165367570/vector/stethoscope-and-baby-pediatric-health-services-medical-attention-to-children-and-youth.jpg?s=612x612&w=0&k=20&c=6FLqgz2A7kMeYxfb0n1YcaCGsQuRmDxhwh8XlkXgMZU=" alt="" />
          <p>Pediatricians</p>
        </div>

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "Neurologist" } })}>
          <img src="data:image/png;base64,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" alt="" />
          <p>Neurologist</p>
        </div>

        <div className="card" onClick={() =>
    navigate("/doctors", { state: { spec: "Gastroenterologist" } })}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxPLIoKFMMuk_kWKAMvXFNFHGw38tmataue9gbB6uXBA&s" alt="" />
          <p>Gastroenterologist</p>
        </div>

      </div>
    </div>
  );
}

export default SpecilityCard;

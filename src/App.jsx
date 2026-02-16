import React from "react";
import { Routes, Route } from "react-router-dom";

// pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignupPage from "./pages/SignupPage";
import CreateAccount from "./Components/CreateAccount";
import DoctorInfo from "./Components/DoctorInfo";
import MyAppoinment from "./Components/MyAppoinment";
import Profile from "./Components/Profile";
import LOginPage from "./Components/LOginPage";








function App() {

  


  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/createaccount" element={<CreateAccount />} />
        <Route path="/doctorinfo" element={<DoctorInfo />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/myappoinment" element={<MyAppoinment />} />
        <Route path="/login" element={<LOginPage />} />
        
      </Routes>
     
    </>
  );
}

export default App;

import React from 'react'
import Navbar from "../Shared/NavBar";
import Footer from "../Shared/Footer";
import Specility from './Specility';
import SpecilityCard from './SpecilityCard';
import DoctorCard from './DoctorCard';
import BookAppoinment from './BookAppoinment';

function HeroSection( ) {

  return (
    <>
    <Navbar/>
    <Specility/>
    <SpecilityCard/>
    <DoctorCard />
    <BookAppoinment/>
    <Footer/>    
    </>
  )
}

export default HeroSection

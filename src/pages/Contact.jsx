import React from 'react'
import "./Contact.css"
import Navbar from '../Shared/NavBar'
import Footer from '../Shared/Footer'

function Contact() {
  return (
   <>
   <Navbar/>
    <div className='main'>
        <div className='Top'>
          <h4>CONTACT US</h4>
        </div>

        <div className='middle'>
          <div className='leftDiv'>
            <img src="https://media.istockphoto.com/id/2208547132/photo/smiling-pediatrician-examining-a-cheerful-young-girl-during-a-checkup.jpg?s=612x612&w=0&k=20&c=f5a4_Ets52OmDSFg6JHrmDeayOeqIWZ_0ZRgNJcauUw="></img>
          </div>
          <div className='rightDiv'>
           <h5>OUR OFFICE</h5>
           <p>Lorem ipsum dolor sit amet.</p>
           <p>Lorem ipsum dolor sit amet.</p>
           <div className='mid'><p>phone:7764756849889</p>
           <p>Email:bhbhjcsabbab</p></div>
           <div className='last'>
            <h5>CAREERS AT PERESCRIPTO</h5>
            <p>Lorem ipsum dolor sit amet.</p>
           </div>
           <button className='jobbtn'>Explore Jobs</button>

          </div>
        </div>
        
        
      </div>
      <Footer/>
   </>
  )
}

export default Contact

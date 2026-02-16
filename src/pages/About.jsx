import React from 'react'
import "./About.css"
import Navbar from '../Shared/NavBar'
import Footer from '../Shared/Footer'

function About() {
  return (
    <>
    <Navbar/>
      <div className='main'>
        <div className='Top'>
          <h4>ABOUT US</h4>
        </div>

        <div className='middle'>
          <div className='leftDiv'>
            <img src="https://previews.123rf.com/images/piksel/piksel1402/piksel140200028/25849457-friendly-male-and-female-doctors.jpg"></img>
          </div>
          <div className='rightDiv'>
            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic sint quod impedit, magnam iure ipsam maiores, saepe qui blanditiis quos repudiandae. Voluptates quas quasi ad velit officiis qui dolorum, consequuntur accusantium amet deleniti nulla dolore mollitia quam esse non culpa consectetur, cum nemo magni molestias eaque dolor quae iusto maxime. Vel eveniet deleniti animi magni ipsum, totam pariatur quasi qui autem praesentium quos cum quisquam sint quis minus culpa tempora cupiditate tenetur labore deserunt necessitatibus? Quas quidem ipsa iure beatae.</p>
            <p><span>Our Vision</span>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni quam quibusdam rem a alias sapiente numquam temporibus fugiat ab, officia cumque neque blanditiis cupiditate qui nulla ea, consequuntur consequatur veritatis.</p>
          </div>
        </div>
        <div className='DownDiv'>
          <h5>Why Choose Us</h5>
          <div className='DownDivRow'>

            <div className='Div1'>
              <h3>EFFICIENCY:</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, quod accusamus? Possimus ab temporibus accusantium fugiat iure eos obcaecati velit.</p>
            </div>
            <div className='Div2'>
              <h3>CONVENIENCE:</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, quod accusamus? Possimus ab temporibus accusantium fugiat iure eos obcaecati velit.</p>
            </div>
            <div className='Div3'>
              <h3>PERSONALIZATION:</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, quod accusamus? Possimus ab temporibus accusantium fugiat iure eos obcaecati velit.</p>
            </div>
          </div>
        </div>
      </div>
<Footer/>
    </>
  )
}

export default About

import React from 'react'
import CreateAccount from '../Components/CreateAccount'
import Navbar from '../Shared/NavBar'
import "./SignupPage.css"

function SignupPage() {
  return (
    <>
    <Navbar/>
    <div className='midbox'>
    <CreateAccount/>
    </div>
    </>
  )
}

export default SignupPage

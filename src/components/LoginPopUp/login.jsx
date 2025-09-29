import React, { useState } from 'react'
import {assets} from '../../assets/assets'
import './login.css'
const login = ({setShowLogin}) => {

    const [currentState,setCurrentState] = useState("Sign Up");

  return (
    <div className='login-popup'>
        <form className="login-popup-container">
            <div className="login-popup-title">
                <h2>{currentState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login-popup-input">
                {currentState === "Login" ? <></> : <input type="text" placeholder='Your Name' required/>}
                <input type="email" placeholder='Your Email' required/>
                <input type="password" placeholder='Enter Password' required/>
            </div>
            <button>{currentState==="Sign Up" ? "Create Account" : "Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" />
                <p>I agree to the Terms of Service and Privacy Policy</p>
            </div>
            {currentState === "Login" ? <p>Create a new account ? <span onClick={()=>{setCurrentState("Sign Up")}}>Click here</span></p> :  <p>Already have an account? <span onClick={()=>{setCurrentState("Login")}}>Login here</span></p>}
        </form>
    </div>
  )
}

export default login
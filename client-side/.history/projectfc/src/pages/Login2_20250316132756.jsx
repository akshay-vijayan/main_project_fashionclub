import React from 'react'
import "./Login2.css"
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { userRegister } from '../services/fetchApi'
import { userLogin } from '../services/fetchApi'
import { useState } from 'react'

function Login2() {

    
    



  return (
    <>
 <div classNameName="wrapper">
    <nav className="nav">
        <div className="nav-logo">
            <p>LOGO .</p>
        </div>
        <div className="nav-menu" id="navMenu">
            <ul>
                <li><a href="#" className="clink ">Home</a></li>
                <li><a href="#" className="clink">Blog</a></li>
                <li><a href="#" className="clink">Services</a></li>
                <li><a href="#" className="clink">About</a></li>
            </ul>
        </div>
        <div className="nav-button">
            <button className="btn white-btn" id="loginBtn" onClick="login()">Sign In</button>
            <button className="btn" id="registerBtn" onClick="register()">Sign Up</button>
        </div>
        <div className="nav-menu-btn">
            <i className="bx bx-menu" onClick="myMenuFunction()"></i>
        </div>
    </nav>

{/* <!----------------------------- Form box ----------------------------------->     */}
    <div className="form-box">
        
        {/* <!------------------- login form --------------------------> */}

        <div className="login-container" id="login">
            <div className="top">
                <span>Don't have an account? <a href="#" onClick="register()">Sign Up</a></span>
                <header>Login</header>
            </div>
            <div className="input-box">
                <input type="text" className="input-field" placeholder="Username or Email"/>
                <i className="bx bx-user"></i>
            </div>
            <div className="input-box">
                <input type="password" className="input-field" placeholder="Password"/>
                <i className="bx bx-lock-alt"></i>
            </div>
            <div className="input-box">
                <input type="submit" className="submit" value="Sign In"/>
            </div>
            <div className="two-col">
                <div className="one">
                    <input type="checkbox" id="login-check"/>
                    <label htmlFor="login-check"> Remember Me</label>
                </div>
                <div className="two">
                    <label><a href="#">Forgot password?</a></label>
                </div>
            </div>
        </div>

        {/* <!------------------- registration form --------------------------> */}
        {/* <div className="register-container" id="register">
            <div className="top">
                <span>Have an account? <a href="#" onClick="login()">Login</a></span>
                <header>Sign Up</header>
            </div>
            <div className="two-forms">
                <div className="input-box">
                    <input type="text" className="input-field" placeholder="Firstname"/>
                    <i className="bx bx-user"></i>
                </div>
                <div className="input-box">
                    <input type="text" className="input-field" placeholder="Lastname"/>
                    <i className="bx bx-user"></i>
                </div>
            </div>
            <div className="input-box">
                <input type="text" className="input-field" placeholder="Email"/>
                <i className="bx bx-envelope"></i>
            </div>
            <div className="input-box">
                <input type="password" className="input-field" placeholder="Password"/>
                <i className="bx bx-lock-alt"></i>
            </div>
            <div className="input-box">
                <input type="submit" className="submit" value="Register"/>
            </div>
            <div className="two-col">
                <div className="one">
                    <input type="checkbox" id="register-check"/>
                    <label htmlFor="register-check"> Remember Me</label>
                </div>
                <div className="two">
                    <label><a href="#">Terms & conditions</a></label>
                </div>
            </div>
        </div> */}
    </div>
</div>   

    </>
  )
}

export default Login2
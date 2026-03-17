import React from 'react'

function Login() {
  return (
    <div className='backgroundwrapper'>
        <div className="wrapper">
             <nav className="nav">
        <div className="nav-logo">
            <p>Fashion Club .</p>
        </div>
        <div className="nav-menu" id="navMenu">
            <ul>
                <li><a href="#" className="link active">Home</a></li>
                <li><a href="#" className="link">Blog</a></li>
                <li><a href="#" className="link">Services</a></li>
                <li><a href="#" className="link">About</a></li>
            </ul>
        </div>
        <div className="nav-button">
            <button className={`btnn ${isLogin?"white-btn":"" }`} id="loginBtn" onClick={login}>Sign In</button>
            <button className={`btnn ${isLogin?"":"white-btn" }`} id="registerBtn" onClick={register}>Sign Up</button>
        </div>
        <div className="nav-menu-btn">
            <i className="bx bx-menu" onClick="myMenuFunction()"></i>
        </div>
    </nav>
















        </div>
    </div>
  )
}

export default Login
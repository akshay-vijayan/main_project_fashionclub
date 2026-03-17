import React from 'react'
import "./Login2.css"
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { userRegister } from '../services/fetchApi'
import { userLogin } from '../services/fetchApi'
import { useState } from 'react'

function Login2() {
    const [isLogin,setIsLogin]=useState(true)
    const [registerDetails, setRegisterDetails]=useState({username:"",email:"",password:""})
    console.log(registerDetails)
    const [loginDetails, setLoginDetails]=useState({username:"",password:""})
    console.log(loginDetails)
    const [error, setError]=useState("")
    const navigate=useNavigate()


    const register=()=>{
        setIsLogin(false)
    }
    const login=()=>{
        setIsLogin(true)
    }

     const regFunction=()=>{
            userRegister(registerDetails).then((res)=>{
                setIsLogin(true)
                toast("user registered",{style:{backgroundColor:"#e8f0fe",color:"#000000"}})
                // console.log(res.data)
            }) .catch(()=>{
                setError("invalid user or password")
            })            
        }

    const logFunction=()=>{
    
            userLogin(loginDetails).then((res)=>{
               console.log(res.data)
               if(res.data.token){
                console.log(res.data.token)
                    if(res.data.is_admin){
    
                        navigate("admin")
                    }
                    else{
                        navigate("home")
    
                    }
    
               }
    
            }   
            ).catch(()=>{
                setError("invalid user or password")
            })
        }
        




  return (
    <>
    <div className="background">
     <div className="wrapper">
        <nav className="nav">
            <div className="nav-logo">
                <p>LOGO .</p>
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
                <button className={`btnn ${isLogin? "white-btn":""} `} id="loginBtn" onClick={()=>{setIsLogin(true)}}>Sign In</button>
                <button className={`btnn ${isLogin? "":"white-btn"}`} id="registerBtn" onClick={()=>{setIsLogin(false)}}>Sign Up</button>
            </div>
            <div className="nav-menu-btn">
                <i className="bx bx-menu" onclick="myMenuFunction()"></i>
            </div>
        </nav>
    
    {/* <!----------------------------- Form box ----------------------------------->     */}
        <div className="form-box">
            
            {/* <!------------------- login form --------------------------> */}
    
            <div className={`login-container ${isLogin?"slide-in":"slide-out"}`} id="login">
                <div className="top">
                    <span>Don't have an account? <a href="#" onClick={register}>Sign Up</a></span>
                    <header>Login</header>
                </div>
                <div className="input-box">
                    <input type="text" className="input-field" placeholder="Username" onChange={(e)=>{setLoginDetails({...loginDetails,username:e.target.value})}}/>
                    <i className="bx bx-user"></i>
                </div>
                <div className="input-box">
                    <input type="password" className="input-field" placeholder="Password" onChange={(e)=>{setLoginDetails({...loginDetails,password:e.target.value})}}/>
                    <i className="bx bx-lock-alt"></i>
                </div>
                {error && <p style={{color:"white",textAlign:"center"}}>{error}</p>}
                <div className="input-box">
                    <input type="submit" className="submit" value="Sign In" onClick={logFunction}/>
                </div>
                <div className="two-col">
                    <div className="one">
                        <input type="checkbox" id="login-check"/>
                        <label for="login-check"> Remember Me</label>
                    </div>
                    <div className="two">
                        <label><a href="#">Forgot password?</a></label>
                    </div>
                </div>
            </div>
    
            {/* <!------------------- registration form --------------------------> */}
            <div className={`register-container ${isLogin?"slide-out":"slide-in"}`} id="register">
                <div className="top">
                    <span>Have an account? <a href="#" onClick={login}>Login</a></span>
                    <header>Sign Up</header>
                </div>
                <div className="two-forms">
                    <div className="input-box">
                        <input type="text" className="input-field" placeholder="Username" onChange={(e)=>{setRegisterDetails({...registerDetails,username:e.target.value})}}/>
                        <i className="bx bx-user"></i>
                    </div>
                    
                </div>
                <div className="input-box">
                    <input type="text" className="input-field" placeholder="Email" onChange={(e)=>{setRegisterDetails({...registerDetails,email:e.target.value})}}/>
                    <i className="bx bx-envelope"></i>
                </div>
                <div className="input-box">
                    <input type="password" className="input-field" placeholder="Password" onChange={(e)=>{setRegisterDetails({...registerDetails,password:e.target.value})}}/>
                    <i className="bx bx-lock-alt"></i>
                </div>
                {error && <p style={{color:"white",textAlign:"center"}}>{error}</p>}
                <div className="input-box">
                    <input type="submit" className="submit" value="Register" onClick={regFunction}/>
                </div>
                <div className="two-col">
                    <div className="one">
                        <input type="checkbox" id="register-check"/>
                        <label for="register-check"> Remember Me</label>
                    </div>
                    <div className="two">
                        <label><a href="#">Terms & conditions</a></label>
                    </div>
                </div>
            </div>
        </div>
    </div>  
    </div> 
    
    </>
  )
}

export default Login2
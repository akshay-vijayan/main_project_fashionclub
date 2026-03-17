import React from 'react'
import styles from "./Signup.module.css";
import { useState,useContext } from 'react'
import { userRegister } from '../services/fetchApi'
import { userLogin } from '../services/fetchApi'
import { toast } from 'react-toastify'
import { Navigate, useNavigate } from 'react-router-dom'
import { loggedUserContext } from '../contextApi/UserContext';


function Signup() {

    const {setLoggedUser}=useContext(loggedUserContext)
    const {LoggedUser}=useContext(loggedUserContext)

    const navigate=useNavigate()
    const [error, setError]=useState("")

    const [isLogin, setIsLogin]=useState(true)

    const login = ()=>{
        setIsLogin(true)
    }
    const register = ()=>{
        setIsLogin(false)
    }
    const [registerDetails, setRegisterDetails]=useState({username:"",email:"",password:""})
    const regFunction=()=>{
        userRegister(registerDetails).then((res)=>{
            setIsLogin(true)
            toast("user registered",{style:{backgroundColor:"#e8f0fe",color:"#000000"}})
            // console.log(res.data)
        })             
    }
    
    const [loginDetails, setLoginDetails]=useState({username:"",password:""})
    // console.log(loginDetails)

    const logFunction=()=>{

        userLogin(loginDetails).then((res)=>{
        //   console.log(res.data.user_id)
        //   console.log(res.data.token)
        //   console.log(res.data.is_admin)
        //   console.log(res.data.username)
          localStorage.setItem("user_id",res.data.user_id)
          localStorage.setItem("token",res.data.token)
          localStorage.setItem("is_admin",res.data.is_admin)
          localStorage.setItem("username",res.data.username)
          
          console.log(res.data)
           if(res.data.token){
            // console.log(res.data.token)
            // localStorage.setItem("token",res.data.token)
           
                if(res.data.is_admin){

                    navigate("/admin")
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
    <> <div className={styles["signup-container"]}>
    <div className={styles.backgroundwrapper}>
        <div className={styles.wrapper}>
        <nav className={styles.snav}>
        <div className={styles["snav-logo"]}>
            <p>Fashion Club .</p>
        </div>
        <div className={styles["snav-menu"]} id="snavMenu">
            <ul>
                <li><a href="#" className={`${styles.link} ${styles.active}`}>Home</a></li>
                <li><a href="#" className={styles.link}>Blog</a></li>
                <li><a href="#" className={styles.link}>Services</a></li>
                <li><a href="#" className={styles.link}>About</a></li>
            </ul>
        </div>
        <div className={styles["snav-button"]}>
            <button type='button' className={`${styles.btnn} ${isLogin?styles["white-btn"]:"" }`} id="loginBtn" onClick={login}>Sign In</button>
            <button type='button' className={`${styles.btnn} ${isLogin?"":styles["white-btn"] }`} id="registerBtn" onClick={register}>Sign Up</button>
        </div>
        <div className={styles["snav-menu-btn"]}>
            <i className="bx bx-menu" ></i>
        </div>
    </nav>

    <div className={styles["form-box"]}>
        
        
        
        <div className={`${styles["login-container"]} ${isLogin?styles["slide-in"]:styles["slide-out"]}`} id="login">
            <div className={styles.top}>
                <span>Don't have an account? <a href="#" onClick={register}>Sign Up</a></span>
                <header className={styles["signup-header"]}>Login</header>
            </div>
            <div className={styles["input-box"]}>
                <input type="text" className={styles["input-field"]} placeholder="Username or Email" onChange={(e)=>{setLoginDetails({...loginDetails,username:e.target.value})}}/>
                <i className="bx bx-user"></i>
            </div>
            <div className={styles["input-box"]}>
                <input type="password" className={styles["input-field"]} placeholder="Password" onChange={(e)=>{setLoginDetails({...loginDetails,password:e.target.value})}}/>
                <i className="bx bx-lock-alt"></i>
            </div>
            {error && <p style={{color:"white",textAlign:"center"}}>{error}</p>}
            <div className={styles["input-box"]}>
                <input type="submit" className={styles.submit} value="Sign In" onClick={logFunction}/>
            </div>
            <div className={styles["two-col"]}>
                <div className={styles.one}>
                    <input type="checkbox" id="login-check"/>
                    <label htmlFor="login-check"> Remember Me</label>
                </div>
                <div className={styles.two}>
                    <label><a href="#">Forgot password?</a></label>
                </div>
            </div>
        </div>
        
        
        
            <div className={`${styles["register-container"]} ${isLogin?styles["slide-out"]:styles["slide-in"]}`} id="register">
            <div className={styles.top}>
                <span>Have an account? <a href="#" onClick={login}>Login</a></span>
                <header className={styles["signup-header"]}>Sign Up</header>
            </div>
            <div className={styles["two-forms"]}>
                <div className={styles["input-box"]}>
                    <input type="text" className={styles["input-field"]} placeholder="Username" onChange={(e)=>{setRegisterDetails({...registerDetails,username:e.target.value})}}/>
                    <i className="bx bx-user"></i>
                </div>
            
            </div>
            <div className={styles["input-box"]}>
                <input type="text" className={styles["input-field"]} placeholder="Email" onChange={(e)=>{setRegisterDetails({...registerDetails,email:e.target.value})}}/>
                <i className="bx bx-envelope"></i>
            </div>
            <div className={styles["input-box"]}>
                <input type="password" className={styles["input-field"]} placeholder="Password" onChange={(e)=>{setRegisterDetails({...registerDetails,password:e.target.value})}}/>
                <i className="bx bx-lock-alt"></i>
            </div>
            <div className={styles["input-box"]}>
                <input type="button" className={styles.submit}  value="Register" onClick={regFunction}/>
            </div>
            <div className={styles["two-col"]}>
                <div className={styles.one}>
                    <input type="checkbox" id="register-check"/>
                    <label htmlFor="register-check"> Remember Me</label>
                </div>
                <div className={styles.two}>
                    <label><a href="#">Terms & conditions</a></label>
                </div>
            </div>
        </div>
        
            
       
      
    </div>
</div> 
</div>  

</div>


   
    
    </>
  )
}

export default Signup
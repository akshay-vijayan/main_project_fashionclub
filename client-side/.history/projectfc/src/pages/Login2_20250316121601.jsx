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
            }).catch(()=>{
                setError("invalid data")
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
  
    </>
  )
}

export default Login2
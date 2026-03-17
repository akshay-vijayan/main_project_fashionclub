import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getLoggedUserProfile } from '../services/fetchApi';

function Wishlist() {
    const [hovered, setHovered] = useState(true);
    const [loggeduser, setLoggedUser] = useState({});

    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const uid=localStorage.getItem("user_id")
    // console.log(uid)
    
    useEffect(()=>{

      getLoggedUserProfile(header,uid).then((res)=>{
                console.log(res.data)
                setLoggedUser(res.data)

      }).catch((error)=>{
        console.log(error.response?.data)
      })
    },[])

  
      const istyle={
          position:"relative",fontSize:"18px",color:"black",marginTop:"3px" ,bottom:"2px" ,right:"1px" 
      }  
  return (
    <>
        <Navvbar/>
        <div style={{padding:"5%"}}>
          <div style={{width:"100%",display:"flex"}}>


          {

            loggeduser.wish.length>0?
            loggeduser.wish.map((res)=>(
                





            ))
            :
            <h3>No Data</h3>
          }
            




            
            



          </div>
        </div>
        
    </>
  )
}

export default Wishlist
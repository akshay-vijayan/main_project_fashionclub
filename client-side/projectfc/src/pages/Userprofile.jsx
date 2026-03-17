import React from 'react'
import Navvbar from './Navvbar'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import DeleteProfile from './DeleteProfile'
import { useEffect,useContext } from 'react'
import { getLoggedUserProfile } from '../services/fetchApi'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


function Userprofile() {
    const [hover, setHover]=useState(false)
    const [created, setCreated]=useState(false)
    const [userPDetails,setUserPDetails]=useState({})
    const nav=useNavigate()
    
    const uid=localStorage.getItem("user_id")
    const header={"Authorization": `Token ${localStorage.getItem("token")}`}
   

    useEffect(()=>{
      getLoggedUserProfile(header,uid).then((res)=>{
        console.log(res.data)
        setUserPDetails(res.data)
        setCreated(true)
        
      }).catch((res)=>{
        console.log(res.errors)
      })
    },[])
    localStorage.setItem("upid",userPDetails.id)
    
    const logOut=()=>{
          localStorage.removeItem("token")
          toast.success("You have been logged out")
          nav("/")
        }




    const maincontainer={
      width:"100%",height:"110vh",display:"flex", justifyContent:"center",alignItems:"center"}

    const secondmaincontainer={
      width:"65%",height:"75%"    }

    const sectiondiv={
      width:"100%",height:"93%",display:"flex",}

    const leftdiv={
      height:"100%",width:"22%",borderRight:"1px solid grey",paddingRight:"28px" }

    const rightdiv={
     width:"100%",height:"100%",padding:"15px 45px 0px 15px",backgroundColor:""}

    const profilediv={
      width:"100%",height:"96%",backgroundColor:"rgba(251, 247, 247, 0.49)",border:"1px solid rgb(182, 184, 193)",display:"flex",justifyContent:"center",boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.2)"}

    const data={}

  return (
    <>

    <Navvbar/>

    <div style={maincontainer}>

      <div style={secondmaincontainer}>
        <div style={{borderBottom:"1px solid rgb(126,129,140)",paddingBottom:"12px"}}>
          <p style={{fontSize:"18px",fontWeight:"700",margin:"0px",padding:"0px",lineHeight:"1"}}>Account</p>
          <p style={{fontSize:"14px",margin:"0px",padding:"0px"}}>{userPDetails.profilename}</p>
        </div>



        <div style={sectiondiv}>
        <div style={leftdiv}>

              <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingTop:"24px",paddingBottom:"8px"}}>
                <p  style={{fontSize:"15px"}}>OverView</p>
              </div>
              <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ORDERS</p>
              <Link to="/userorder" style={{textDecoration:"none",margin:"0px",padding:"0px",color:"black"}}>
                <p  style={{fontSize:"15px"}} >Orders&return</p></Link>
              </div>
              <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p  style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ACCOUNT</p>
                <p style={{fontSize:"16px",fontWeight:"700",color:"rgb(20,205,168)",marginBottom:"0px"}}>Profile</p>
                <Link to={`/useraddress/${userPDetails.id}`} style={{textDecoration:"none",margin:"0px",padding:"0px",color:"black"}}>  <p style={{marginBottom:"0px",fontSize:"15px"}}>Address</p></Link>
                <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save Cards</p>
                {/* <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save UPI</p> */}
                <button style={{margin:"0px",border:"none",backgroundColor:"transparent",padding:"0px",color:"rgba(36, 37, 39, 0.85)"}} onClick={logOut}>Logout</button>
                
                <DeleteProfile uid={userPDetails.id} />
                
              </div>
               <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>CREDITS</p>
                <p  style={{fontSize:"15px"}}>Coupons</p>

               </div>
               <div style={{paddingTop:"25px"}}>
                 <p  style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>LEGAL</p>
                <p  style={{margin:"0px",fontSize:"15px"}}>Terms of Use</p>
                <p  style={{fontSize:"15px"}}>Privacy Policy</p>

               </div>



        </div>
        <div style={rightdiv}>
 
                      { created?  
                        (
                              <div style={profilediv}>
                                <div style={{width:"70%"}} >
                                  <div style={{padding:"40px 0px 10px 25px",borderBottom:"1px solid grey"}}>
                                    <p style={{fontSize:"18px",fontWeight:"700"}}>Profile Details</p>
                                  </div>
                                <div>
                                    <table style={{minWidth:"80%",marginTop:"4%",marginBottom:"4%"}}>
                                      <tbody>                                       
                                        <tr><td style={{padding:"2% 6% "}}>Full Name</td><td>{userPDetails.profilename !== undefined && userPDetails.profilename !== null ? userPDetails.profilename: "Nil"}</td></tr>
                                        <tr><td style={{padding:"2% 6% "}}>Mobile</td><td>{userPDetails.phone !== undefined && userPDetails.phone !== null ? userPDetails.phone : "Nil"}</td></tr>
                                        <tr><td style={{padding:"2% 6% "}}>Email ID</td><td>{userPDetails.email !== undefined && userPDetails.email !== null ? userPDetails.email : "Nil"}</td></tr>
                                        <tr><td style={{padding:"2% 6% "}}>Gender</td><td>{userPDetails.gender !== undefined && userPDetails.gender !== null ? userPDetails.gender : "Nil"}</td></tr>
                                        <tr><td style={{padding:"2% 6% "}}>Date of Birth</td><td>{userPDetails.dob !== undefined && userPDetails.dob !== null ? userPDetails.dob : "Nil"}</td></tr>
                                        <tr><td style={{padding:"2% 6% "}}>Location</td><td>{userPDetails.data !== undefined && userPDetails.data !== null ? userPDetails.data : "Nil"}</td></tr>
                                        <tr><td style={{padding:"3% 6% "}}>Alternate Mobile</td><td>{userPDetails.aphone !== undefined && userPDetails.aphone !== null ? userPDetails.aphone : "Nil"}</td></tr>
                                      </tbody>
                                    </table>
                                </div>
                                <Link to={`/editudetails/${userPDetails.id}`} style={{textDecoration:"none",margin:"0px",padding:"0px"}}> <div style={{width:"90%",padding:"2%",marginLeft:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>EDIT</div></Link> 
                                </div>
                              </div>
                          )
                          :  
                          (
                                <div style={profilediv}>
                                <div style={{width:"70%",backgroundColor:""}} >

                                    <div style={{padding:"40px 0px 10px 25px",borderBottom:"1px solid grey"}}>
                                      <p style={{fontSize:"18px",fontWeight:"700"}}>Profile Details</p>
                                    </div>
                                  <div style={{backgroundColor:"",margin:"4% 3% 0% 3%",fontSize:"17px",display:"flex"}}>
                                    <div style={{marginLeft:"1%"}}>
                                    <p style={{margin:"0px"}}>The user hasn't created a account yet.</p>
                                    <p>Would you like to create one...</p>
                                    </div>
                                    <div style={{backgroundColor:"",marginLeft:"15%"}}>
                                      <i style={{color:"#d6d0d0ff",fontSize:"95px"}} className='bx  bxs-user'  ></i> 
                                  
                                    </div>
                                  </div>
                                <Link to="/userform" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
                                  <div style={{position:"relative",top:"-10px",width:"35%",padding:"1%",marginLeft:"4%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}} >CREATE</div></Link>

                                </div>
                              </div>
                            )           
            }
        </div>
        </div>       
      </div>
    </div>


    </>
  )
}

export default Userprofile
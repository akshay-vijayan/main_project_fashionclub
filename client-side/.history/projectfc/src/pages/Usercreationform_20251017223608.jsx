import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react'
import { toast } from 'react-toastify'
import { addUserProfile } from '../services/fetchApi'
import { useNavigate } from 'react-router-dom'
import { getUserProfileDetails } from '../services/fetchApi'


function Usercreationform() {

  const nav=useNavigate()

  const [userPDetails,setPDetails]=useState({})


  const [ hover , setHover]=useState(false)
  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  const [formdata , setFormdata]=useState({phone:"",profilename:"",email:"",gender:"",dob:"",aphone:""})
  console.log(header,formdata)

  useEffect(()=>{

    getUserProfileDetails(header,5).then((res)=>{
    console.log(res.data)


    }).catch((res)=>{
      console.log(errors)
    })







  },[])
    const {profilename,phone,dob,email,gender} = formdata

    const submit=()=>{
          if(!profilename || !phone || !dob || !email || !gender)
            {
              toast("invalid data",{style:{backgroundColor:"#e8f0fe",color:"#000000"}})
            }
          else
            {
              addUserProfile(header,formdata).then((res)=>{
              console.log(res.data)
              toast("Profile Created",{style:{backgroundColor:"#e8f0fe",color:"#000000"}})

              nav("/userprofile")
              }).catch((res)=>{
              // console.log(res.data)
              })      
            }
        }

    const maincontainer={
    width:"100%",height:"140vh",display:"flex", justifyContent:"center",alignItems:"center",marginTop:"-29px"
    }

    const secondmaincontainer={
      width:"65%",height:"75%"
    }

    const sectiondiv={
      width:"100%",height:"93%",display:"flex",
    }

    const leftdiv={
      height:"100%",width:"22%",borderRight:"1px solid grey",paddingRight:"28px"
    }

    const rightdiv={
     width:"100%",height:"100%",padding:"15px 45px 0px 15px"
    }

       const profilediv={
      width:"100%",height:"100%",backgroundColor:"rgba(251, 247, 247, 0.49)",border:"1px solid rgb(182, 184, 193)",display:"flex",justifyContent:"center",boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.2)"
      
    }
  return (
    <>

    <Navvbar/>
    

     <div style={maincontainer}>

      <div style={secondmaincontainer}>
        <div style={{borderBottom:"1px solid rgb(126,129,140)",paddingBottom:"12px"}}>
          <p style={{fontSize:"18px",fontWeight:"700",margin:"0px",padding:"0px",lineHeight:"1"}}>Account</p>
          <p style={{fontSize:"14px",margin:"0px",padding:"0px"}}>Akshay v</p>
        </div>



        <div style={sectiondiv}>
        <div style={leftdiv}>

              <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingTop:"24px",paddingBottom:"8px"}}>
                <p  style={{fontSize:"15px"}}>OverView</p>
              </div>
              <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ORDERS</p>
                <p  style={{fontSize:"15px"}} >Orders&return</p>
              </div>
              <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p  style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ACCOUNT</p>
            {/* <Link to="/userprofile" style={{margin:"0px",padding:"0px",color:"black",textDecoration:"none"}}>  <p style={{fontSize:"15px",marginBottom:"0px"}}>Profile</p></Link>  */}

                <p style={{fontSize:"16px",fontWeight:"700",color:"rgb(20,205,168)",marginBottom:"0px"}}>Profile</p>
                <p style={{marginBottom:"0px",fontSize:"15px"}}>Address</p>
                <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save Cards</p>
                <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save UPI</p>
                <p style={{fontSize:"15px"}}>Delete Account</p>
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
            <div style={profilediv}>

              <div style={{width:"90%"}} >
                <div style={{padding:"40px 0px 10px 25px",borderBottom:"1px solid grey"}}>
                  <p style={{fontSize:"18px",fontWeight:"700"}}>Profile Details</p>
                </div>
                <div style={{width:"100%",height:"80%",padding:"3% 25px 10px 25px"}}>
                  <p style={{margin:"0px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"24px",left:"12px"}}> Mobile Number</p>
                  <input type="number" style={{width:"100%",height:"9%",padding:"14px 0px 0px 12px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} onChange={(e)=>{setFormdata({...formdata,phone:e.target.value})}} />



                  <p style={{margin:"7px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"15px",left:"7px",backgroundColor:"white",display:'inline-block'}}> Full Name</p>
                  <input type="text" style={{width:"100%",height:"7%",padding:"0px 0px 0px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}}  onChange={(e)=>{setFormdata({...formdata,profilename:e.target.value})}} />

                  <p style={{margin:"7px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"15px",left:"7px",backgroundColor:"white",display:'inline-block'}} > Email</p>
                  <input type="email" style={{width:"100%",height:"7%",padding:"0px 0px 0px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} onChange={(e)=>{setFormdata({...formdata,email:e.target.value})}} />

                  <p style={{margin:"7px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"15px",left:"7px",backgroundColor:"white",display:'inline-block'}} >Gender</p>
                  <input type="text" style={{width:"100%",height:"7%",padding:"0px 0px 0px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} onChange={(e)=>{setFormdata({...formdata,gender:e.target.value})}} />

                  <p style={{margin:"7px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"15px",left:"7px",backgroundColor:"white",display:'inline-block'}} > Birthday</p>
                  <input type="text" style={{width:"100%",height:"7%",padding:"0px 0px 0px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} onChange={(e)=>{setFormdata({...formdata,dob:e.target.value})}} />

                  <p style={{fontSize:"14px",fontWeight:"700",color:"rgba(77, 70, 70, 0.95)",margin:"21px 10px 0px 0px"}}>Alternate mobile details</p>

                  <p style={{margin:"0px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"10px",left:"14px",backgroundColor:"white",display:'inline-block'}} > Alternate Number</p>
                  <input type="number" style={{width:"100%",height:"7%",padding:"0px 0px 0px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} onChange={(e)=>{setFormdata({...formdata,aphone:e.target.value})}} />

              
                  <div style={{width:"100%",padding:"8px",margin:"8% 0px",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}} onClick={submit}>CREATE</div>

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

export default Usercreationform
import React from 'react'
import Navvbar from './Navvbar'
import { Link,useParams } from 'react-router-dom'
import Newaddress from "./Newaddress"
import Editaddress from './Editaddress'
import DeleteProfile from './DeleteProfile'
import { useEffect,useState } from 'react'
import { getUserProfileDetails } from '../services/fetchApi'
import { getUserDefaultAddress } from '../services/fetchApi'
import { deleteUserAddress,postDAddress} from '../services/fetchApi'
import { toast } from 'react-toastify'


function Useraddress() {

  const {upid}=useParams()
  // console.log(upid)
  const [uPDetails,setUPDetails]=useState({useraddress:[]})
  const [uDefaultAddress,setUDefaultAddress]=useState({})
  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  const uid=localStorage.getItem("user_id")
  // console.log(uDefaultAddress.id)
  useEffect(()=>{

    // used this function because the data that we get from getuserprofiledetails is list of object when it comes to address
    // getUserDefaultAddress(header).then((res)=>{
    //   // console.log(res.data)
    //   setUDefaultAddress(res.data)
    // }).catch((res)=>{
    //     console.log(res.errors)
    // })
      getUserProfileDetails(header,upid).then((res)=>{
        console.log(res.data)
        setUPDetails(res.data)
      }).catch((res)=>{
        console.log(res.error)
      })

  },[])


  const submit=(id)=>{
    console.log(id)
    deleteUserAddress(header,id).then((res)=>{
        console.log(res.data)
        toast.success("address successfully deleted")
        postDAddress(header,id).then((info)=>{
          console.log(info.data)
          toast.success(`${info.data}`)
        }).catch((error)=>{
          console.log(error.response?.data)
        })

        

      }
    ).catch((error)=>{
      console.log(error.response?.data)


    })
    
  }



  // const address=uPDetails?.useraddress||[]
  // const normaladdress=address.filter((res)=>{ 
  //         if (res.default!="DEFAULT"){
  //           return res
  //         }
          
  // })
  // console.log(normaladdress)
  
    



    const maincontainer={
      width:"100%",height:"110vh",display:"flex", justifyContent:"center",alignItems:"center"}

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
      width:"90%",backgroundColor:"white"     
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
                <Link to="/userprofile" style={{margin:"0px",padding:"0px",color:"black",textDecoration:"none"}}>   <p  style={{fontSize:"15px"}} >Orders&return</p></Link> 
              </div>
              <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                <p  style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ACCOUNT</p>
                <Link to="/userprofile" style={{margin:"0px",padding:"0px",color:"black",textDecoration:"none"}}>  <p style={{fontSize:"15px",marginBottom:"0px"}}>Profile</p></Link> 
                <Link to="/useraddress" style={{textDecoration:"none",margin:"0px",padding:"0px",color:"rgb(20,205,168)"}}>  <p style={{marginBottom:"0px",fontSize:"16px",fontWeight:"700"}}>Address</p></Link>
                <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save Cards</p>
                <p  style={{marginBottom:"0px",fontSize:"15px"}}>Save UPI</p>
                <DeleteProfile/>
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
                  <div style={{width:"100%",display:"flex",justifyContent:"space-between"}} >
                      <p style={{fontSize:"18px",fontWeight:"700",paddingTop:"7px",lineHeight:"1.2"}}>Saved Address</p>  
                      <div style={{fontSize:"16px",fontWeight:"500",textAlign:"center",padding:"4px 1% 0px 1%", border:"1px solid rgb(126,129,140)",borderRadius:"5px"}}><Newaddress id={upid}/></div>             
                  </div>

            {/* #############################iterate############################## */}


            {
              uPDetails?.useraddress?.length>0?
              uPDetails?.useraddress?.map((res)=>(

                
                  <div key={res.id} style={{width:"100%",backgroundColor:""}}>
                    <p style={{fontSize:"11px",fontWeight:"700",margin:"2% 0px 5px 0px"}}>{res.default=="DEFAULT"?"DEFAULT ADDRESS":""}</p>   
                    <div style={{width:"100%",backgroundColor:"rgba(251, 247, 247, 0.49)",border:"1px solid rgb(182, 184, 193)",boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.2)"}}>
                        <div style={{width:"100%",borderBottom:"1px solid rgb(182, 184, 193) ",padding:"9px 0px 20px 9px",fontSize:"14px"}}>
                            <p style={{fontWeight:"500",fontSize:"14px",marginBottom:"2px",textTransform:"capitalize"}}>{res.name}</p>
                            <p style={{margin:"0px",textTransform:"capitalize"}}>{res.hname},{res.lmark}</p>
                            <p style={{margin:"0px",textTransform:"capitalize"}}> P.O.{res.post}</p>
                            <p style={{margin:"0px",textTransform:"capitalize"}}>{res.region}</p>
                            <p style={{margin:"0px",textTransform:"capitalize"}}>{res.district},{res.state}-{res.pin}</p>
                            <p style={{margin:"0px"}}>Mobile:7356544402</p>
                        </div>
                         {/* style={{border:"none",backgroundColor:"transparent",fontWeight:"500",width:"100%"}} */}
                        <div style={{width:"100%",display:"flex",justifyContent:"space-around",padding:"0% 0px"}}>
                            <div style={{backgroundColor:"",width:"50%",display:"flex",justifyContent:"center",borderRight:"1px solid rgb(182, 184, 193)"}}>{ res.id && <Editaddress aid={res.id}/>}</div>
                            <div style={{width:"50%",padding:"0.7% 1%",display:"flex",justifyContent:"center"}}><button style={{border:"none",backgroundColor:"transparent",fontWeight:"500",width:"100%"}} onClick={()=>{submit(res.id)}}>Remove</button></div>
                        </div>
                    </div>
                  </div>
              )):

              <h4>No Data</h4>
            }
              {/* ############################end##################################### */}


              </div>
            </div>
          </div>   
        </div>
      </div> 
    </>
  )
}

export default Useraddress
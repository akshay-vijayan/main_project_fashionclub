import React from 'react'
import Navvbar from './Navvbar'
import { Link } from 'react-router-dom'
import DeleteProfile from './DeleteProfile'
import Ratebutton from './Ratebutton'
import Reviewbutton from './Reviewbutton'
import { useEffect,useState } from 'react'
import { userOrders,getUserProfileDetails } from '../services/fetchApi'


function Userorder() {
  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  const userprofileID=localStorage.getItem("upid")
  const [order,setOrder]=useState([])
  const [prouser,setProUser]=useState([])

    useEffect(()=>{
      userOrders(header,userprofileID).then((res)=>{
        // console.log(res.data)
        setOrder(res.data)
      }).catch((error)=>{
        console.log(error.response?.data)
      })


      getUserProfileDetails(header,userprofileID).then((res)=>{
        console.log(res.data)
        setProUser(res.data)
      })
      




    },[])

console.log(order)




      const maincontainer={
      width:"100%",height:"110vh",display:"flex", justifyContent:"center",alignItems:"center"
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
      width:"90%",backgroundColor:"white"     
    }

  return (
    <>
    <Navvbar/>
      <div style={maincontainer}>
    
          <div style={secondmaincontainer}>
            <div style={{borderBottom:"1px solid rgb(126,129,140)",paddingBottom:"12px"}}>
              <p style={{fontSize:"18px",fontWeight:"700",margin:"0px",padding:"0px",lineHeight:"1"}}>Account</p>
              <p style={{fontSize:"14px",margin:"0px",padding:"0px",textTransform:"capitalize"}}>{prouser.profilename}</p>
            </div>
    
    
    
            <div style={sectiondiv}>
            <div style={leftdiv}>
    
                  <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingTop:"24px",paddingBottom:"8px"}}>
                    <p  style={{fontSize:"15px"}}>OverView</p>
                  </div>
                  <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                    <p style={{fontSize:"11px",marginBottom:"9px", color:"rgb(126,129,140)"}}>ORDERS</p>
                    <p  style={{fontSize:"15px",color:"rgb(20,205,168)",fontWeight:"700"}} >Orders&return</p>
                  </div>
                  <div style={{borderBottom:"1px solid  rgb(182, 184, 193)",paddingTop:"25px",paddingBottom:"8px"}}>
                    <p  style={{fontSize:"11px",marginBottom:"10px", color:"rgb(126,129,140)"}}>ACCOUNT</p>
                 <Link to="/userprofile" style={{margin:"0px",padding:"0px",color:"black",textDecoration:"none"}}>  <p style={{fontSize:"15px",marginBottom:"0px"}}>Profile</p></Link> 
                    <Link to="/useraddress" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>  <p style={{marginBottom:"0px",fontSize:"15px",color:"black"}}>Address</p></Link>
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
                        <p style={{fontSize:"18px",fontWeight:"700",paddingTop:"7px",lineHeight:"1.2"}}>All Orders</p>  
                      </div>
                        {/* bagcontainer *******************************/}
                      <div style={{width:"100%",backgroundColor:"rgb(245,245,245)",padding:"4% 1.5% 1.5% 1.5%"}}>
                        {/* bag **********************/}


                          {
                            order.length>0?
                            order.map((res)=>(
                              <div key={res.id} style={{width:"100%",padding:"3% 3% 2% 3%",backgroundColor:"rgba(255, 255, 255, 0.49)",border:"1px solid rgb(182, 184, 193)",boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.2)",marginBottom:"0.5%"}}>
                                <div style={{display:"flex",gap:"10px",marginBottom:"0.5%"}}>
                                    <div >< i style={{fontSize:"20px",padding:"5px",backgroundColor:" rgb(12, 18, 44)",color:"white",borderRadius:"50%"}} className='bx  bx-package'  ></i> </div>
                                    <div style={{marginTop:"5px"}}> 
                                        <p style={{fontSize:"11px",fontWeight:"700",margin:"2% 0px 5px 0px",lineHeight:"1.1px",textTransform:"uppercase"}}>{res.status}</p> 
                                        <p style={{fontSize:"11px",margin:"0px 0px 5px 0px"}}>on Fri,20 May</p>                            
                                    </div>
                                </div>
                                
                                {/* orderitem ***********************/}

                                {
                                  res.items.length>0?
                                  res.items.map((item)=>(
                                   <div key={item.id} style={{backgroundColor:"lightcyan",marginTop:"0.5%"}}>
                                    <div style={{display:"flex",gap:"4%",backgroundColor:"lightgray",padding:"2%"}}> 
                                        <div style={{width:"58px",height:"65px",border:"1px solid grey"}}>
                                            <img src={`http://127.0.0.1:8000${item.bproduct.image}`} alt="image" width="100%" height="100%"/>
                                        </div>
                                        <div>
                                            <p style={{margin:"0px",fontSize:"14px",textTransform:"capitalize"}}>{item.bproduct.brand}</p>
                                            <p style={{margin:"0px",fontSize:"14px"}}>Men Burgundy Round Neck Drop Shoulder Sleeves Cotton T-shirt</p>
                                            <p style={{margin:"0px",fontSize:"14px"}}>Size: {item.size}</p>
                                        </div>
                                    </div>                             

                                    {res.status==="Delivered"? <div style={{display:"flex",justifyContent:"space-between",backgroundColor:"lightgray",marginTop:"1px",padding:"2%"}}>
                                           <div>{ item.bproduct.id && <Ratebutton pid={item.bproduct.id}/>}</div>
                                            <div>{ item.bproduct.id && <Reviewbutton pid={item.bproduct.id }/>}</div>
                                            
                                    </div>:""
                                    
                                  
                                  } 
                                   
                                </div>
                                  ))
                                  :
                                  <h4>No Items</h4>
                                  
                                }
                                {/* *****************item************************ */} 
                                <div style={{backgroundColor:"lightgray",marginTop:"1%",padding:"3% 1.5%",display:"flex",justifyContent:"space-between"}}>
                                  <div>Payment Method: <span style={{fontWeight:"500",color:res.status==="Delivered"?"red":"black"}}  >{res.status==="Delivered"?"PAID" :res.payment_method}</span></div>
                                  <div>Total Amount: <span style={{fontWeight:"500"}}>{res.total_amount}rs</span> </div>
                                  
                                  </div>
                        </div>
                           ))
                           :
                           <h3>No Data</h3>
                          }                        
                        {/* *****************bag***************** */}

                    </div>
                    {/* **********************container bag***************** */}
                </div>   
            </div>
        </div>           
    </div>   
</div>
    
</>
  )
}

export default Userorder
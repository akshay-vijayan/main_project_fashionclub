import React from 'react'
import Navvbar from './Navvbar.jsx'
import { useState,useEffect } from 'react'
import { Link,useParams } from 'react-router-dom'
import { getUserBItems,getUserAddress } from '../services/fetchApi.js'
import Editaddress from './Editaddress.jsx'
import NAddressBagModal from './NAddressBagModal.jsx'

function Bagaddress() {

    const {aid}=useParams()
    // console.log(aid)
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const upid=localStorage.getItem("upid")
    const [hover,setHover]=useState(false)
    const [bagitems,setBagItems]=useState([])
    const [bTotal,setBTotal]=useState({})
    const [userAddress,setUserAddress]=useState({})
    
    
   
    
    
    useEffect(()=>{
      
        getUserBItems(header,upid).then((res)=>{
            // console.log(res.data)
        setBagItems(res.data)
        const total=res.data.reduce((sum,product)=>{
            const mrp=product.total_amount+product.damount || 0
            const discount=product.total_amount+product.damount || 0
            return{

                tmrp:sum.tmrp+mrp,
                tdiscount:sum.tdiscount+discount
            }
        },{tmrp:0,tdiscount:0})
        setBTotal(total)

    }).catch((error)=>{
        console.log(error.resonse?.data)
    })
    
    
    getUserAddress(header,aid).then((res)=>{
        console.log(res.data)
        setUserAddress(res.data)
    }).catch((error)=>{
        console.log(error.resonse?.data)
    })
},[])


    const remove=()=>{
        setUserAddress({})
    }
 
    const dataCollection=(data)=>{
        setUserAddress(data)
        
    }




console.log(userAddress)
// console.log(bagitems)



  return (
    <>   
    <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>
                <div style={{marginLeft:"19%",width:"42%",paddingRight:"1.3%"}}>

                    <div style={{width:"100%",display:"flex",justifyContent:"space-between", padding:"2.5% 0px",marginBottom:"1.1%",borderRadius:"4px"}}>
                        <div style={{fontSize:"14px"}}>
                            <p style={{margin:"0px",fontSize:"16px",fontWeight:"700",marginTop:"4px"}}>Select Delivery Address</p>
                        </div>
                        <div>
                        <NAddressBagModal f={dataCollection}/>
                        {/* <button style={{backgroundColor:"transparent",color:"rgb(20,205,168)",fontSize:"11px",fontWeight:"700",width:"140px",padding:"7% ",border:"1px solid rgb(20,205,168)",borderRadius:"5px"}}>ADD NEW ADDRESS</button>  */}
                        </div>
                    </div>
                 
                    


                    <div style={{width:"100%"}}>
                    <p style={{fontSize:"11px",fontWeight:"700",margin:"2% 0px 5px 0px"}}>DEFAULT ADDRESS</p>              
                    <div style={{width:"100%",backgroundColor:"rgba(251, 247, 247, 0.49)",border:"1px solid rgb(182, 184, 193)",boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.2)"}}>
                        <div style={{width:"100%",borderBottom:"1px solid rgb(182, 184, 193) ",padding:"9px 0px 20px 9px",fontSize:"14px"}}>
                            <p style={{fontWeight:"500",fontSize:"14px",marginBottom:"2px"}}>{userAddress?.name}</p>
                            <p style={{margin:"0px"}}>{userAddress?.hname},{userAddress?.lmark}, P.O. Olavanna, Calicut-19</p>
                            <p style={{margin:"0px"}}>{userAddress?.region}</p>
                            <p style={{margin:"0px"}}>{userAddress?.district}</p>
                            <p style={{margin:"0px"}}>{userAddress?.state}</p>
                            <p style={{margin:"0px"}}>Mobile:7356544402</p>
                        </div>
                        <div style={{width:"100%",display:"flex",justifyContent:"space-around",padding:"0% 0px",backgroundColor:""}}>
                            <div style={{backgroundColor:"",padding:"0% 1%",width:"50%",display:"flex",justifyContent:"center",borderRight:"1px solid rgb(182, 184, 193)"}}><Editaddress aid={aid} f={dataCollection}/></div>
                            <div style={{width:"50%",padding:"0% 1%",display:"flex",justifyContent:"center"}}><button style={{border:"none",backgroundColor:"transparent",fontWeight:"500"}} onClick={remove}>Remove</button></div>
                        </div>
                    </div>
                  </div>











{/* ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc */}


                    <div style={{display:"flex", justifyContent:"space-between",padding:"2.5% 0px",margin:"5.1% 0px",border:"1px dashed rgb(88, 101, 99) "}}>
                        <div>
                        <button style={{backgroundColor:"transparent",color:"rgb(20,205,168)",fontSize:"14px",fontWeight:"700",width:"160px",padding:"7% ",border:"none",borderRadius:"5px"}}>+ Add New Address</button> 
                        </div>
                    </div>
                    <div style={{backgroundColor:"transparent",height:"1px",border:"none"}}></div>
                </div>





            <div style={{width:"350px",position:"absolute",right:"246px",height:"77%",top:"75px",paddingTop:"1.6%",paddingLeft:"1%",borderLeft:"1px solid rgb(88, 101, 99) "}}>
                <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",marginBottom:"15px"}}>DELIVERY ESTIMATES</p>
             
            {
                bagitems.length>0?
                bagitems.map((res)=>(
                <div key={res.id} style={{marginTop:"4%",paddingBottom:"4%",display:"flex",gap:"10px"}}>
                  <div style={{width:"45px",height:"50px",border:"1px solid rgb(182, 184, 193)"}}>
                  <img src={`http://127.0.0.1:8000${res.fproduct.image}`} alt="img" width="100%" height="100%"  />
                  </div>
                  <p style={{fontSize:"14px",marginTop:"13px"}}>Estimated Delivery by <span style={{fontWeight:"500",fontSize:"14px"}}>30 may 2025</span></p>
                </div>
                ))
                :
                <h3>No Data</h3>
            }
                <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingBottom:"1%"}}>
                    <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",margin:"20px 0px"}}>PRICE DETAILS</p>                   
                    <div style={{display:"flex",justifyContent:'space-between'}}>
                        <p style={{fontSize:"14px",lineHeight:"1.2"}}>Total MRP</p>
                        <span>{bTotal.tmrp} Rs</span>
                    </div>
                    <div  style={{display:"flex",justifyContent:'space-between'}}>
                        <p style={{fontSize:"14px",lineHeight:"1.2"}}>Discount on MRP</p>
                        <span>-{bTotal.tdiscount} Rs</span>
                    </div>
                    <div  style={{display:"flex",justifyContent:'space-between'}}>
                        <p style={{fontSize:"14px",lineHeight:"1.2"}}>Coupon Discount</p>
                        <span>Apply Coupon</span>
                    </div>
                    <div style={{display:"flex",justifyContent:'space-between'}}>
                        <div style={{display:"flex" ,gap:"3%",width:"75%"}} >                  
                             <p style={{marginTop:"4px",fontSize:"14px",lineHeight:"1.2"}}>Platform Fee</p><span>Know More</span>
                        </div>
                        <span>20 Rs</span>
                    </div>
                    <div  style={{display:"flex",justifyContent:'space-between'}}>
                        <div style={{display:"flex" ,gap:"3%",width:"75%"}} >
                            <p style={{marginTop:"4px",fontSize:"14px",lineHeight:"1.2"}}>Shipping Fee</p><span>Know More</span>
                        </div>
                        <span>FREE</span>
                    </div>                  
                </div>

             <div  style={{display:"flex",justifyContent:'space-between',margin:"10px 0px 10px 0px"}}>
                        <p style={{fontSize:"14px",fontWeight:"500",color:"rgb(23, 24, 24)",marginBottom:"0px"}}>Total Amount</p>
                        <span>1091 Rs</span>
                    </div>
                    <Link to={`/bagpayment/${userAddress.id}`} style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"100%",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>CONTINUE</div>
                      </Link> 











            </div>





    
    
    
    
    
    
    
    
    
    
    
    
    </>

  )
}

export default Bagaddress
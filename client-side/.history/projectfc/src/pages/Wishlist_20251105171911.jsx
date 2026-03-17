import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react';
import { Link,useNavigate} from 'react-router-dom';
import { getLoggedUserProfile,removewproduct } from '../services/fetchApi';
import { toast } from 'react-toastify';
import SizeMselection from './SizeMselection';

function Wishlist() {
    const [hovered, setHovered] = useState(true);
    const [loggeduser, setLoggedUser] = useState({});
    const [scale,setScale]=useState()
    const [paint,setPaint]=useState()
    const nav=useNavigate()
    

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

    const closing=(pid)=>{
      removewproduct(header,pid).then((res)=>{
        console.log(res.data)
        toast.success("product removed")

      }).catch((error)=>{
        console.log(error.response?.data)
      })



    }
  
      const istyle={
          position:"relative",fontSize:"18px",color:paint===true?"white":"black",marginTop:"3px" ,bottom:"2px" ,right:"1px" 
      }  
  return (
    <>
         <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>
        <div style={{padding:"4%"}}>
          <div style={{width:"100%",display:"flex",flexWrap:"wrap"}}>

          {

            loggeduser?.wish?.length>0?
            loggeduser.wish.map((res)=>(
              <div key={res.id} style={{marginRight:"10px",width:"220px",height:"360px",border:"",position:"relative",overflow:"hidden",boxShadow:hovered===res.id? "0px 7px 20px rgba(0, 0, 0, 0.2)":"none"}} onMouseEnter={()=>{setHovered(res.id)}} onMouseLeave={()=>{setHovered()}}>
                      
                      <span style={{fontSize:"30px",color:"rgba(22, 21, 21, 0.77)",position:"absolute",zIndex:"100",left:"2px",top:"-4px"}} onClick={()=>{closing(res.id)}}><i className='bx  bx-x' ></i> </span>
                     <Link to={`/detailedproduct/${res.id}`} style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"100%",height:"280px",border:"",backgroundColor:"rgba(196, 147, 147, 0.4)"}}>
                       <img src="/images/productimage2.png" alt="image" width="99%" height="99%" style={{transform:scale===res.id?"scale(1.1)":"scale(1)",transition:"transform 0.8s ease-out"}}  onMouseEnter={()=>{setScale(res.id)}} onMouseLeave={()=>{setScale()}} />
                     </div>
                    </Link>       
                     <div style={{padding:"8px 10px "}}>
                       <p style={{fontSize:"14px",margin:"0px",fontWeight:"500",color:"black"}}>Dzant</p>
                       <p style={{fontSize:"14px",margin:"0px",color:"rgb(97, 85, 85)"}}>Men Solid Cotton T-shirt</p>
                       <span style={{margin:"0px",fontWeight:"500",fontSize:"14px",color:"black"}}>Rs.324</span>
                       <span style={{color:"grey",textDecoration:"line-through",marginLeft:"7px",fontSize:"12px"}}>119</span>
                       <span style={{color:"red",marginLeft:"7px",fontSize:"12px"}}>(71% OFF)</span>
                       <div style={{width:"100%",height:"118px",backgroundColor:"white",position:"absolute",left:"-0px",bottom:"0.1px",padding:"8px 10px ",opacity:hovered===res.id?"1":"0"}}   >
                              <SizeMselection style={{border:"1px solid grey",padding:"4px 2px",display:"flex",justifyContent:"center",marginTop:"11px",width:"100%",backgroundColor:paint===true?"rgba(0, 0, 0, 0.8)":"transparent"}} onMouseEnter={()=>{setPaint(true)}} onMouseLeave={()=>{setPaint(false)}}/>
                             {/* <button style={{border:"1px solid grey",padding:"4px 2px",display:"flex",justifyContent:"center",marginTop:"11px",width:"100%",backgroundColor:paint===true?"rgba(0, 0, 0, 0.8)":"transparent"}}  onMouseEnter={()=>{setPaint(true)}} onMouseLeave={()=>{setPaint(false)}}>
                               < i style={istyle} className='bx  bxs-shopping-bag'></i>
                               <span style={{fontSize:"13px",fontWeight:"500",marginTop:"1px",paddingLeft:"5px",color:paint===true?"white":"black"}}>MOVE TO BAG</span>
                             </button> */}
                               <p style={{fontSize:"14px",margin:"18px 0px 0px 0px",color:"rgb(97, 85, 85)"}}>Men Solid Cotton T-shirt</p>
                               <span style={{margin:"0px",fontWeight:"500",fontSize:"14px",color:"black"}}>Rs.324</span>
                               <span style={{color:"grey",textDecoration:"line-through",marginLeft:"7px",fontSize:"12px"}}>119</span>
                               <span style={{color:"red",marginLeft:"7px",fontSize:"12px"}}>(71% OFF)</span>
 
                       </div>
 
                     </div>
 
 
 
                   </div>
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
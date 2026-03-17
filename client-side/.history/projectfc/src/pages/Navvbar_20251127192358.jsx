import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchProducts } from '../services/fetchApi'
import { toast } from 'react-toastify'
import { Navigate } from 'react-router-dom'

function Navvbar() {

    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [filterword, setFilterWord]=useState("")
    // console.log(filterword)


    const nav=useNavigate()

    const submit=()=>{
        if(filterword){
                searchProducts(header,filterword).then((res)=>{
            // console.log(res.data)
            toast.success("searched successfully")
            if (res.data){              
                nav("/listproduct",{state:{products:res.data}})
            }
        }).catch((error)=>{
            console.log(error.response?.data)
            toast.warning("search not successfull")
        })




        }
    

    }


    const [border, setBorder]=useState()
    const [hover, setHover]=useState()

    const navstyle={
        position:"sticky",top:"0px",display:"flex",width:"100%", height:"80px",backgroundColor:"rgb(239,234,234)",lineHeight:"80px",
       borderBottom:"1px solid rgb(224, 219, 219)", boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)"       
    }

    const nlayout={
        width:"20%",  display:"flex", justifyContent:"start",  fontWeight:"500",  fontSize:"14px",  paddingTop:"2px" 
    }

    const riconcontainer = {
        marginTop:"20px", display:"flex",  flexDirection:"column", marginLeft:"2%", textAlign:"center", fontWeight:"500", fontSize:"13px",lineHeight:"20px",paddingBottom:"10px"
    }

    const istyle={
        position:"relative",fontSize:"24px",color:"black"     
    }
    const spanstyle={
        color:"black"
    }


    const searchbar={
        lineHeight:"10px",width:"100%",height:"35px",paddingLeft:"43px",border:"1px solid rgb(224, 219, 219)",borderRadius:"5px",marginTop:"3px"
    }

    const searchlens = {
        borderRadius:"5px 0px 0px",borderRight:"1px solid lightgrey",display:"inline-block",position:"absolute",left:"0%",padding:"2% 1.4% 0.8% 1.8%",top:"4px",border:"none",backgroundColor:"transparent"
    } 


  return (
    <> 
    
        
     <div style={navstyle}>
        <div>
            <p style={{fontSize:"25px",fontWeight:"600",marginLeft:"80px",marginRight:"70px"}}>fashion.club</p></div>
            <div style={nlayout}>
                <p  style={{borderBottom:border==4?"2px solid red":"none", marginBottom:"0px"} } onMouseEnter={()=>{setBorder(4)}} onMouseLeave={()=>{ setBorder(null)}}>MEN</p>
                <p style={{borderBottom:border==5?"2px solid red":"none", marginBottom:"0px",marginLeft:"10%"} } onMouseEnter={()=>{setBorder(5)}} onMouseLeave={()=>{ setBorder(null)}}>WOMEN</p>
                <p  style={{borderBottom:border==6?"2px solid red":"none", marginBottom:"0px",marginLeft:"10%"} } onMouseEnter={()=>{setBorder(6)}} onMouseLeave={()=>{ setBorder(null)}}>KIDS</p>
            <Link to="/home" style={{marginLeft:"10%",padding:"0px",textDecoration:"none",color:"black"}}>
              <p  style={{borderBottom:border==7?"2px solid red":"none", marginBottom:"0px",marginLeft:"10%"} } onMouseEnter={()=>{setBorder(7)}} onMouseLeave={()=>{ setBorder(null)}}>HOME</p>
           </Link>
        </div>
        

        <div style={{marginLeft:"15%",width:"28%",marginRight:"3%",lineHeight:"0px",marginTop:"20px",position:"relative"}}>
            <input style={searchbar} type="text" placeholder="search_products" value={filterword}   onChange={(e)=>{setFilterWord(e.target.value)}} />
            <button style={{...searchlens,...{boxShadow:hover===1?"2px 4px 3px rgba(0, 0, 0, 0.2)":""}}}  onMouseEnter={()=>{setHover(1)}} onMouseLeave={()=>{setHover(null)}}  onClick={submit}>
             <i style={{fontSize:"20px"}} className="bx bx-search" ></i>
             </button>   
        </div>

      <Link to="/userprofile" style={{margin:"0px",padding:"0px",textDecoration:"none"}}>
       <div style={{...riconcontainer,...{borderBottom:border===1?"2px solid black":"none"}}} onMouseEnter={()=>{setBorder(1)}} onMouseLeave={()=>{setBorder(null)}}>
           < i style={istyle} className='bx  bx-user'></i>
            <span style={spanstyle}>Profile</span> 
        </div></Link>
       
       
        <Link to="/wishlist" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>        
        <div style={{...riconcontainer,...{borderBottom:border===2?"2px solid black":"none",margin:"20px 0px 0px 25px",padding:"0px 0px 10px 0px"}}} onMouseEnter={()=>{setBorder(2)}} onMouseLeave={()=>{setBorder(null)}}>
            < i style={istyle} className='bx  bx-heart'></i> 
            <span style={spanstyle}>Whislist</span>
        </div>
        </Link>
        <Link to="/bag" style={{marginLeft:"28px",padding:"0px",textDecoration:"none"}}>
        <div style={{...riconcontainer,...{borderBottom:border===3?"2px solid black":"none",padding:"0px 5px 10px 0px"}}} onMouseEnter={()=>{setBorder(3)}} onMouseLeave={()=>{setBorder(null)}}>
           < i style={istyle} className='bx  bx-shopping-bag'></i> 
            <span style={spanstyle}>Bag</span>
        </div></Link>

    </div>

    </>
  
  )
}

export default Navvbar
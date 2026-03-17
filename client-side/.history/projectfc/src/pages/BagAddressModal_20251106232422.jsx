import React from 'react'
import { useState,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import {loggedUAddress } from '../services/fetchApi';
import { useNavigate } from 'react-router-dom';

function BagAddressModal({id}) {
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [uaddress,setUAddress]=useState([])
    const [add,setAdd]=useState([])

    const nav=useNavigate()

    useEffect(()=>{

        loggedUAddress(header,id).then((res)=>{
            console.log(res.data)
            setUAddress(res.data)
        })

    },[])
    const [sel,setsel]=useState(false)
    const [hover2,setHover2]=useState("none")
    const [paint,setPaint]=useState(false)
    // const [tempData,setTempData]=useState("")
        
    const [selectedOption,setSelectedOption]=useState("")
    const addSize=(value)=>{
            setsel(value)

          
            // nav()
            // const damt=(product.price)*(product.discount/100)
            // const tamt=product.price-damt
            // setTempData({...tempData,size:value,damount:damt,total_amount:tamt})   
        }    
    const save=()=>{ 
          const address=uaddress.filter(res=>res.id===Number(sel))
                            
            setAdd(address)
            console.log(address)
            
            console.log(add)
            
            // nav("/bagaddress",{state:{address:add}})
            // toast.success("happy")
            // handleClose()      
            
        }
        
        console.log(add)
// console.log(uaddress)
    
      
    const exbutton={backgroundColor:"transparent",color:"rgb(20,205,168)",
            fontSize:"11px",fontWeight:"700",width:"140px",padding:"7% ",
            border:"1px solid rgb(20,205,168)",borderRadius:"5px"}

    const mtitle={
        backgroundColor:"rgb(225, 220, 220)",
        fontSize:"24px",
        fontWeight:"bold",
        color:"black"
    }
    const mfooter={
        backgroundColor:"rgb(225, 220, 220)",
        display:"flex",
        justifyContent:"space-evenly",   
    }
    const mbody={
        backgroundColor:"rgba(255, 255, 255, 1)" ,padding:"2% 4% 2% 1%"     
    }

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <> <Button style={exbutton} variant=""  onClick={handleShow} onMouseEnter={()=>{setPaint(true)}} onMouseLeave={()=>{setPaint(false)}}>
            CHANGE ADDRESS
        </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Select Address</Modal.Title>
    </Modal.Header>

    <Modal.Body style={mbody}>
        <div style={{backgroundColor:""}}>
            {
                uaddress.length>0?  
                uaddress.map((res)=>(

                <div key={res.id}  style={{border:"",backgroundColor:"",display:"flex"}}>       
                <input
                    type="radio"
                    value={res.id}
                    checked={selectedOption === `${res.id}`}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize(nvalue)
                    }}
                    
                    
                />
                <div style={{fontSize:"14px",width:"100%",backgroundColor:hover2===`${res.id}`?"rgb(20,205,168,0.2)":"rgb(20,205,168,0.1)", padding:"2.5%",marginBottom:"1.1%",borderRadius:"4px",border:sel===`${res.id}`?"1px solid rgba(129, 130, 136, 1)":"1px solid rgb(182, 184, 193)",marginLeft:"1%"}} onMouseEnter={()=>{setHover2(`${res.id}`)}} onMouseLeave={()=>{setHover2("none")}}>
                    <p style={{margin:"0px"}}>{res.name}</p>
                    <p style={{margin:"0px"}}>Pranavam,Vattakandy</p>                   
                    <p style={{margin:"0px"}}>P.O. Olavanna</p>
                    <p  style={{margin:"0px"}}>Pin 301586</p>
                    <div style={{display:"flex"}}>
                    <p style={{margin:"0px"}}>Calicut,Kerala</p>
                    <p style={{marginLeft:"3%",marginBottom:"0px"}}>PH:7895320</p>
                    </div>
                </div>
                </div>

                ))
                :
                <h4>No Data</h4>
            }
        </div>               
    </Modal.Body>

    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    No    
                </Button>
                <Button  variant="secondary" onClick={save}>
                    Yes
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default BagAddressModal
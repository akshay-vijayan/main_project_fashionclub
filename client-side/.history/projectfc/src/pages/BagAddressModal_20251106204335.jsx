import React from 'react'
import { useState,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { getOneProduct,addBagItem,removewproduct } from '../services/fetchApi';
import { useNavigate } from 'react-router-dom';

function BagAddressModal({mid}) {
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [product,setProduct]=useState({})

    useEffect(()=>{
        getOneProduct(header,mid).then((res)=>{
            // console.log(res.data)
            setProduct(res.data)
        }).catch((error)=>{
            console.log(error.response?.data)
        })
    },[])
        console.log(product)
        console.log(product.price)
    const [paint,setPaint]=useState()
    const [sel,setsel]=useState(false)
    const [hover2,setHover2]=useState("none")
    const [tempData,setTempData]=useState("")
        
    const [selectedOption,setSelectedOption]=useState("")
    const addSize=(option1,value)=>{
            setsel(option1)
            const damt=(product.price)*(product.discount/100)
            const tamt=product.price-damt
            setTempData({...tempData,size:value,damount:damt,total_amount:tamt})   
        }
            
        console.log(tempData)
    
    const moveToBag=()=>{   
                addBagItem(header,product.id,tempData).then((res)=>{
                    console.log(res.data)
                    handleClose()  
                }).catch((error)=>{
                    console.log(error.response?.data)
                })

                
                removewproduct(header,product.id).then((res)=>{
                        console.log(res.data)
                    toast.success("Moved To Bag")                
                    }).catch((error)=>{
                        console.log(error.response?.data)
                    })
                
    }

     const istyle={
          position:"relative",fontSize:"18px",color:paint===true?"white":"black",marginTop:"3px" ,bottom:"2px" ,right:"1px" 
      }
      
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
        backgroundColor:"rgba(255, 255, 255, 1)" ,padding:"2% 2% 2% 1%"     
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
                <div  style={{border:"",backgroundColor:"",display:"flex"}}>
        
                <input
                    type="radio"
                    value="L"
                    checked={selectedOption === "L"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option3",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("L")}}
                    onMouseLeave={()=>{setHover2("none")}}
                />
                <div style={{fontSize:"14px",width:"100%",backgroundColor:"rgb(20,205,168,0.1)", padding:"2.5%",marginBottom:"1.1%",borderRadius:"4px",border:sel==="option3"?"1px solid rgba(240, 20, 20, 0.94)":"1px solid rgb(182, 184, 193)",marginLeft:"1%"}}>
                    <p style={{margin:"0px"}}>Akshay</p>
                    <p style={{margin:"0px"}}>Pranavam,Vattakandy</p>                   
                    <p style={{margin:"0px"}}>P.O. Olavanna</p>
                    <p  style={{margin:"0px"}}>Pin 301586</p>
                    <div style={{display:"flex"}}>
                    <p style={{margin:"0px"}}>Calicut,Kerala</p>
                    <p style={{marginLeft:"3%",marginBottom:"0px"}}>PH:7895320</p>
                    </div>
                </div>
    


            </div>

                            <div  style={{border:"",backgroundColor:"",display:"flex"}}>
        
                <input
                    type="radio"
                    value="L"
                    checked={selectedOption === "L"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option3",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("L")}}
                    onMouseLeave={()=>{setHover2("none")}}
                />
                <div style={{fontSize:"14px",width:"100%",backgroundColor:"rgb(20,205,168,0.1)", padding:"2.5%",marginBottom:"1.1%",borderRadius:"4px",border:sel==="option3"?"1px solid rgba(240, 20, 20, 0.94)":"1px solid rgb(182, 184, 193)",marginLeft:"1%"}}>
                    <p style={{margin:"0px"}}>Akshay</p>
                    <p style={{margin:"0px"}}>Pranavam,Vattakandy</p>                   
                    <p style={{margin:"0px"}}>P.O. Olavanna</p>
                    <p  style={{margin:"0px"}}>Pin 301586</p>
                    <div style={{display:"flex"}}>
                    <p style={{margin:"0px"}}>Calicut,Kerala</p>
                    <p style={{marginLeft:"3%",marginBottom:"0px"}}>PH:7895320</p>
                    </div>
                </div>
    


            </div>


     
        </div> 

               
    </Modal.Body>

    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    No    
                </Button>
                <Button  variant="secondary" onClick={moveToBag}>
                    Yes
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default BagAddressModal
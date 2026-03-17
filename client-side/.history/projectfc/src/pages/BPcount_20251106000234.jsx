import React from 'react'
import { useState,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { getOneBagItem } from '../services/fetchApi';


function BPcount({m}) {
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [bitem,setBItem]=useState({})

    useEffect(()=>{
        getOneBagItem(header,22).then((res)=>{
            // console.log(res.data)
            setBItem(res.data)
        }).catch((error)=>{
            console.log(error.response?.data)
        })
    },[])
        // console.log(bitem)
        // console.log(bitem.price)
   
    const [sel,setsel]=useState(false)
    const [hover2,setHover2]=useState("none")
  
        
    const [selectedOption,setSelectedOption]=useState("")
    const addSize=(option1,value)=>{
            setsel(option1)
            const c= Number(value)
            console.log(c)
            console.log(typeof value)
            // const damt=(bitem.fproduct.price)*(bitem.fproduct.discount/100)
            // console.log(bitem.fproduct.price-damt)
            // console.log(bitem.fproduct.discount)
            // console.log(bitem.fproduct.discount/100)
            // const tdamt=(bitem.fproduct.price)*(bitem.fproduct.discount/100)*Number(value)
            // console.log(damt)
            // const tamt=(bitem.fproduct.price-damt)*Number(value) || bitem.fproduct.price* Number(value)
            // setBItem({...bitem,count:value,damount:tdamt,total_amount:tamt})   
        }
            
        console.log(bitem)
    
    const moveToBag=()=>{   
               

                toast.success("Moved To Bag")                
                
               
                
    }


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
        backgroundColor:"rgb(225, 220, 220)"      
    }

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <> <Button variant=""  onClick={handleShow}>
            
            <span style={{backgroundColor:'lightgrey',padding:"1px 9px",fontSize:"14px",fontWeight:"500"}}>Qty:1</span>
        </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Select A Size</Modal.Title>
    </Modal.Header>

    <Modal.Body style={mbody}>
        <div style={{backgroundColor:"",marginLeft:"15%"}}>
            <label>
                <input
                    type="radio"
                    value="1"
                    checked={selectedOption === "1"}
                    onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option1",nvalue)
                            }}
                    onMouseEnter={()=>{setHover2("S")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="S"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option1"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                 />
                <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option1"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"33px"}}>1</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="2"
                    checked={selectedOption === "2"}
                    onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option2",nvalue)
                        }}
                    onMouseEnter={()=>{setHover2("M")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="M"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option2"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                    onMouseLeave={()=>{setHover2("none")}}
                    />
                    <span style={{marginLeft:"0px",fontSize:"16px",fontWeight:"500",color:sel==="option2"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"30px"}}>2</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="3"
                    checked={selectedOption === "3"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option3",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("L")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="L"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option3"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option3"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"35px"}}>3</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="4"
                    checked={selectedOption === "4"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option4",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("XL")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="XL"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option4"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{fontSize:"16px",fontWeight:"500",color:sel==="option4"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"30px"}}>4</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="5"
                    checked={selectedOption === "5"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option5",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("XXL")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="XXL"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option5"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{fontSize:"16px",fontWeight:"500",color:sel==="option5"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"30px"}}>5</span>
            </label>
     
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

export default BPcount
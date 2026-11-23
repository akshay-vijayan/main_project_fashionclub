import React from 'react'
import { useState,useEffect,useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { getOneProduct,addBagItem,removewproduct } from '../services/fetchApi';
import { useNavigate } from 'react-router-dom';
import { bagContext } from '../contextApi/UserContext';

function SizeMselection({mid}) {
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [product,setProduct]=useState({})
    const {setBagConState}=useContext(bagContext)
    const {setBagConState}=useContext(bagContext)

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
      
    const exbutton={border:"1px solid grey",
        padding:"4px 2px",display:"flex",justifyContent:"center",
        marginTop:"11px",width:"100%",
        backgroundColor:paint===true?"rgba(0, 0, 0, 0.8)":"transparent"}
  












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

    const exportbutton={
        fontSize:"15px",
        width:"103px",
        padding:"0px",
        marginBottom:"15px"
    }
    
    const mbody={
        backgroundColor:"rgb(225, 220, 220)"      
    }

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <> <Button style={exbutton} variant=""  onClick={handleShow} onMouseEnter={()=>{setPaint(true)}} onMouseLeave={()=>{setPaint(false)}}>
            < i style={istyle} className='bx  bxs-shopping-bag'></i>
            <span style={{fontSize:"13px",fontWeight:"500",marginTop:"1px",paddingLeft:"5px",color:paint===true?"white":"black"}}>MOVE TO BAG</span>
        </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Select A Size</Modal.Title>
    </Modal.Header>


    <Modal.Body style={mbody}>
        <div style={{backgroundColor:"",marginLeft:"23%"}}>
            <label>
                <input
                    type="radio"
                    value="S"
                    checked={selectedOption === "S"}
                    onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option1",nvalue)
                            }}
                    onMouseEnter={()=>{setHover2("S")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="S"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option1"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                 />
                <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option1"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"34px"}}>S</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="M"
                    checked={selectedOption === "M"}
                    onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option2",nvalue)
                        }}
                    onMouseEnter={()=>{setHover2("M")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="M"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option2"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                    onMouseLeave={()=>{setHover2("none")}}
                    />
                    <span style={{marginLeft:"0px",fontSize:"16px",fontWeight:"500",color:sel==="option2"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"33px"}}>M</span>
            </label>
            <label>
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
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="L"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option3"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option3"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"34px"}}>L</span>
            </label>
            <label>
                <input
                    type="radio"
                    value="XL"
                    checked={selectedOption === "XL"}
                   onChange={(e) => {
                        const nvalue=e.target.value
                        setSelectedOption(nvalue);addSize("option4",nvalue)
                    }}
                    onMouseEnter={()=>{setHover2("XL")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="XL"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option4"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{fontSize:"16px",fontWeight:"500",color:sel==="option4"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"33px"}}>XL</span>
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

export default SizeMselection
import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { productRating } from '../services/fetchApi';

function Ratebutton({pid}) {
  // console.log(pid)
  const [data,setData]=useState({})
  const header={"Authorization":`Token ${localStorage.getItem("token")}`}

  const rating=()=>{
    productRating(header,pid,data).then((res)=>{
      console.log(res.data)
      toast.success("Rated")
      handleClose()
    }).catch((error)=>{
      console.log(error.response?.data)

    })
  }




    const mandp={
      margin:"0px",padding:"0px",fontWeight:"500"
    }
    const mtitle={
        backgroundColor:"rgba(121, 119, 119, 0.52)",
        fontSize:"24px",fontWeight:"bold",color:"black"
    }
    const mfooter={
        backgroundColor:"rgb(225, 220, 220)",
        display:"flex",justifyContent:"space-evenly",  
    }

    const divstyle={  
      margin:"2% 0%"
    }

    const exportbutton={
       backgroundColor:"Transparent",border:"none",color:"green",fontWeight:"500",padding:"0px"
    }
    
    const mbody={
        backgroundColor:"rgb(225, 220, 220)"  ,
        paddingBottom:"0px"    
    }

    const buttonstyle={
        width:"15%"
    }

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    // *****************************************************


    const [sel,setsel]=useState(false)
    const [hover2,setHover2]=useState("none")
    const [selectedOption,setSelectedOption]=useState("")
        const addSize=(option1,value)=>{
            setsel(option1)
            setData({...data,rating:value})   
        }
        console.log(data)
  

  return (
    <> <Button style={exportbutton} variant=""  onClick={handleShow}>
    Rate
  </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Rate</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
                    <div style={divstyle}>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label style={mandp}>How much do you rate this product ?</Form.Label>
                    </Form.Group>
                    </div>
                </Form>

      {/* ######################################################################################## */}

                <div style={{backgroundColor:"",marginLeft:"16%",marginTop:"15px",marginBottom:"0px"}}>
            <label>
                <input
                    type="radio"
                    value="1"
                    checked={selectedOption === "1"}
                    onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option1",nvalue)
                            }}
                    onMouseEnter={()=>{setHover2("1")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="1"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option1"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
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
                    onMouseEnter={()=>{setHover2("2")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="2"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option2"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                    onMouseLeave={()=>{setHover2("none")}}
                    />
                    <span style={{marginLeft:"0px",fontSize:"16px",fontWeight:"500",color:sel==="option2"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"29px"}}>2</span>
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
                    onMouseEnter={()=>{setHover2("3")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="3"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option3"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option3"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"34px"}}>3</span>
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
                    onMouseEnter={()=>{setHover2("4")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="4"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option4"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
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
                    onMouseEnter={()=>{setHover2("5")}}
                    onMouseLeave={()=>{setHover2("none")}}
                    style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="5"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option5"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                />
                <span style={{fontSize:"16px",fontWeight:"500",color:sel==="option5"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"29px"}}>5</span>
            </label>
     
        </div> 


          



































{/* ##################################################################################################### */}


    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    Cancel   
                </Button>
                <Button style={buttonstyle} variant="secondary" onClick={rating}>
                    Rate
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default Ratebutton
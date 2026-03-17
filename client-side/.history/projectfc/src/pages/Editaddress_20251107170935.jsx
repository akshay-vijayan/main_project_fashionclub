import React from 'react'
import { useState,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { getUserAddress } from '../services/fetchApi';
import { putUserAddress } from '../services/fetchApi';


function Editaddress({aid,f}) {

  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  const [address ,setAddress]=useState({name:"",hname:"",lmark:"",post:"",region:"",district:"",state:"",pin:""})

// console.log(aid)
// console.log(address)
// console.log(header)
  useEffect(()=>{
    if (aid){
        getUserAddress(header,aid).then((res)=>{
      // console.log(res.data)
      setAddress(res.data)
      if(res.data.length>0){
        
      }
      f(res.data)

    }).catch((res=>{
      console.log(res.errors)
    }))

    }
  
  },[])



    // console.log(address)

    
    const {name,hname,post,district,state,pin}=address;
    const formData=()=>{
      if (!name || !hname || !post || !district || !state || !pin)
      { 
         toast.warning("inavlid data")      
      }
      else {
    
        putUserAddress(header,aid,address).then((res)=>{
          console.log(res.data)
          toast.warning("Address updated")
          handleClose()

        })   
       }
      


    }
    const mandp={
      margin:"0px",
      padding:"0px"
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
        justifyContent:"space-between",
        
    }

    const exportbutton={
        fontSize:"16px",
        fontWeight:"500",
        width:"250px",
        height:"35px",
        paddingTop:"5px",
    }
    
    const mbody={
        backgroundColor:"rgba(255, 255, 255, 1)"
        
    }
    
    const mbutton={
        backgroundColor:"rgb(125, 108, 109)"
    }
    const mcontainer={
        display:"flex",
        justifyContent:"space-between"
    }
    const mifield={
        // width:"100px"
        paddingRight:"35px",
        borderRadius:"5px",
        boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)"
    }
    const mborder={
        // width:"100px"
        borderRadius:"5px",
        boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)"
    }

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <> <Button style={exportbutton} variant="" onClick={handleShow}>
    Edit
  </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Address</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label style={mandp}>Name</Form.Label>
                    <Form.Control style={mborder} type="text" placeholder="Name"  autoFocus onChange={(e)=>{setAddress({...address,name:e.target.value})}} value={address.name}/>
                    </Form.Group>

                  <div style={mcontainer}>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>House name</Form.Label>
                    <Form.Control style={mifield} type="text" placeholder="House Name" autoFocus onChange={(e)=>{setAddress({...address,hname:e.target.value})}} value={address.hname}/>
                    </Form.Group>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Land Mark</Form.Label>
                    <Form.Control style={mifield} type="text" placeholder="Land Mark" autoFocus  onChange={(e)=>{setAddress({...address,lmark:e.target.value})}} value={address.lmark}/>
                    </Form.Group>
                    </div>
                    <div style={mcontainer}>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Post</Form.Label>
                    <Form.Control style={mifield}  type="text" placeholder="Post" autoFocus  onChange={(e)=>{setAddress({...address,post:e.target.value})}} value={address.post}/>
                    </Form.Group>
                    <Form.Group className="mt-4 mb-2" controlId="exampleForm.ControlInput1">
                    <Form.Control  style={mifield}  type="text" placeholder="Pin" autoFocus  onChange={(e)=>{setAddress({...address,pin:e.target.value})}} value={address.pin}/>
                    </Form.Group>
                    </div>

                 
                 
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Region</Form.Label>
                    <Form.Control style={mborder} type="text" placeholder="Region" autoFocus  onChange={(e)=>{setAddress({...address,region:e.target.value})}} value={address.region}/>
                    </Form.Group>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>District</Form.Label>
                    <Form.Control style={mborder} type="text" placeholder="District" autoFocus  onChange={(e)=>{setAddress({...address,district:e.target.value})}} value={address.district}/>
                    </Form.Group>
                    <Form.Group className="mb-2" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>State</Form.Label>
                    <Form.Control style={mborder} type="text" placeholder="State" autoFocus  onChange={(e)=>{setAddress({...address,state:e.target.value})}} value={address.state}/>
                    </Form.Group>
                  
                    
                   
                </Form>
    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    Close
                </Button>
                <Button  variant="secondary" onClick={formData}>
                    Save Changes
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default Editaddress
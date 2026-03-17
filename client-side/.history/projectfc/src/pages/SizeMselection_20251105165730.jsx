import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { deleteUserProfile } from '../services/fetchApi';

function SizeMselection({uid}) {


    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const formData=()=>{ 
        deleteUserProfile(header,uid).then((res)=>{
          console.log(res.data)
          toast.warning("Profile deleted")
          handleClose()
        })   
    }
    const mandp={
      margin:"0px",
      padding:"0px",
      fontWeight:"500"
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
    <> <Button style={exportbutton} variant=""  onClick={handleShow}>
    Delete Account
  </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Warning</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label style={mandp}>Do you want to delete this profile ?</Form.Label>
                    </Form.Group>
                </Form>
    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    No    
                </Button>
                <Button  variant="secondary" onClick={formData}>
                    Yes
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default SizeMselection
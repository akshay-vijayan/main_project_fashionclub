import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';


function Aviewcustomer() {
    const [show, setShow] = useState(false);
       
           const handleClose = () => setShow(false);
           const handleShow = () => setShow(true);
   
   
           const mandp={
               margin:"0px",
               padding:"0px",
              fontWeight:"500"
             }
         
             const mtitle={
              
                 backgroundColor:"#207c49",
                 fontSize:"24px",
                 fontWeight:"bold",
                 color:"white",
                 width:"550px"
               }
               const mfooter={
                 backgroundColor:"rgb(225, 220, 220)",
                   display:"flex",
                   justifyContent:"space-between",
                   width:"550px",
                   padding:"5px"
                   
                   
               }
               
               const mbody={
                   backgroundColor:"rgb(239,234,234)",
                   width:"550px",
                  
                   
                 
             }
     
   
          
   
         
   
    
   
         
  return (
  
    
    <> <Button variant="primary" style={{border:"none",backgroundColor:"#f3f3f3"}}  onClick={handleShow}>
    Delete
  </Button>

  <Modal  show={show} onHide={handleClose} >
    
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
      <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
            <Button variant="danger" onClick={handleClose}>
                    Delete
                </Button>
                <Button style={{padding:" 8px 22px"}} variant="secondary" onClick={handleClose}>
                    Back
                </Button> 
                </div>           
    </Modal.Footer>
  </Modal>
   
   </>
  )
}

export default Aviewcustomer
import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { deleteUserRegister } from '../services/fetchApi';
import { toast } from 'react-toastify';
import UserContext from '../contextApi/UserContext';
import { customerContext } from '../contextApi/UserContext';


function Aviewcustomer({uid}) {

  const {setCustomerConstate}=useContext(customerContext)

const removeuser=()=>{

  deleteUserRegister(uid).then((res)=>{
      console.log(res.data)
      setCustomerConState(res)
      toast.success("User Deleted")
      handleClose()

  }).catch((error)=>{
    console.log(error.response?.data)
        
      })

}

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
                 backgroundColor:"rgb(239,234,234)",
                   display:"flex",
                   justifyContent:"space-evenly",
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
      
            <Button variant="danger" onClick={removeuser}>
                    Delete
                </Button>
                <Button style={{padding:" 8px 22px"}} variant="secondary" onClick={handleClose}>
                    Back
                </Button> 
                
    </Modal.Footer>
  </Modal>
   
   </>
  )
}

export default Aviewcustomer
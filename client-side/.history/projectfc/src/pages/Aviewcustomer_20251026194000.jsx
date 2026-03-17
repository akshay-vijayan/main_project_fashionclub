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
               padding:"0px"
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
                   width:"550px"
                   
               }
               
               const mbody={
                   backgroundColor:"rgb(239,234,234)",
                   width:"550px",
                  
                   
                 
             }
                  const mborder={
                 // width:"100px"
                 borderRadius:"5px",
                 boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)"
             }
   
             const mdiv={
             display:"flex",
             }
   
             const tdiv ={
               width:"100%",
           
             
             }
   
             const tstyle1={
         
               backgroundColor:"rgb(243, 243, 243,0.3)",
               borderBottom:"1px solid #ddd",
               textAlign:"center",
               fontSize:"17px",
               boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)",
               // backdropFilter:"blur(25px)"
               borderRadius:"5px"
               
             }
             const tstyle={
       
               fontSize:"17px",
               textAlign:"center",
              
             }
             const pspan={
               // paddingLeft:"10px",
               
           
              
             }
   
         
  return (
  
    
    <> <Button variant="primary" style={{border:"none",backgroundColor:"#f3f3f3"}}  onClick={handleShow}>
    View
  </Button>

  <Modal  show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Customer Details</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
        <div style={mdiv}>
                   
                    <div style={tdiv}>
                    </div>
                    <div style={{marginLeft:"10px",marginTop:"27px"}}>
                    <img src="./images/signupbg.jpg" alt="images" width="225px" height="225px" objectfit="cover" />
                    </div>
                   
                     
                </div>
                    
                </Form>
    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="danger" onClick={handleClose}>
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
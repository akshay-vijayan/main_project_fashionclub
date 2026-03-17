import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { additionalImage } from '../services/fetchApi';

function AadditionalImg({pid}) {
    const [data,setData]=useState({})
    console.log(data)
    const header={"Authorization":`Token ${localStorage.getItem("token")}`,"Content_Type":"multi-part/form_data"}



    const {image1,image2,image3,image4}=data



    const submit=()=>{ 
        if (!image1 || !image2 || !image3 || !image4){
            toast.warning("Invalid Data")
            }
        else{
        const form= new FormData

        form.append("image1",image1)
        form.append("image2",image2)
        form.append("image3",image3)
        form.append("image4",image4)
       
        additionalImage(header,pid,form).then((res)=>{
          console.log(res.data)
          toast.warning("submitted succussefully")
          handleClose()
        }).catch((error)=>{
          console.log(error.response?.data)
        }) 

        }

    }













   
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
    
    }
    const mfooter={
        backgroundColor:"rgb(225, 220, 220)",
        display:"flex",
        justifyContent:"space-evenly",
       
       
        
    }
      const mborder={
        width:"100%",
        borderRadius:"5px",
        backgroundColor:"rgba(255, 255, 255, 1)",
        marginBottom:"1%"
    }

    const exportbutton={
       backgroundColor:"Transparent",border:"none",color:"green",fontWeight:"500",padding:"0px"
    }
    
    const mbody={
         backgroundColor:"rgb(235,228,228)",
        paddingLeft:"16px" ,
        paddingRight:"14px",
        paddingBottom:"10px"
    }

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <> <Button style={{border:"none",backgroundColor:"transparent",padding:"10px 0px"}} variant=""  onClick={handleShow}>
    Add Image
  </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Add Images</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
        <div style={{boxShadow:"3px 3px 20px 1px rgba(152, 144, 144, 1)"}}>
             <Form >
                  
                    <Form.Control autoFocus placeholder='image1' style={mborder} type="file" onChange={(e)=>{setData({...data,image1:e.target.files[0]})}}/>
                    <Form.Control placeholder='image2' style={mborder} type="file" onChange={(e)=>{setData({...data,image2:e.target.files[0]})}}/>
                    <Form.Control placeholder='image3' style={mborder} type="file" onChange={(e)=>{setData({...data,image3:e.target.files[0]})}}/>
                    <Form.Control placeholder='image4' style={mborder} type="file" onChange={(e)=>{setData({...data,image4:e.target.files[0]})}}/>
                   
                </Form>
        </div>
               
    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="secondary" onClick={handleClose}>
                    Discard    
                </Button>
                <Button  variant="secondary" onClick={submit}>
                    Upload
                </Button>            
    </Modal.Footer>
  </Modal></>
  )
}

export default AadditionalImg
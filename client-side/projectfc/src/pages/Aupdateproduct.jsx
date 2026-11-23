import React from 'react'
import { useState,useEffect,useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify"
import { putProduct,getOneProduct } from '../services/fetchApi';
import { productContext } from '../contextApi/UserContext';

function Aupdateproduct({pid}) {
  const header={"Authorization":`Token ${localStorage.getItem("token")}`,"Content-Type":"multi-part/form_data"}
  const [product ,setProduct]=useState({productname:"",brand:"",color:"",material:"",fit:"",collar:"", sleeves:"",occassion:"",discount:"",price:"",image:"",productinfo:""})

  const {setProductConState}=useContext(productContext)
    useEffect(()=>{
      
      getOneProduct(header,pid).then((res)=>{
          // console.log(res.data)
          setProduct(res.data)

      }).catch((error)=>{

        console.log(error.response?.data)


      })},[])


    // console.log(product)

    
        const {productname,brand,color,price}=product;
        const formData=()=>{
          if (!productname || !brand || !color || !price)
          {
              toast.warning("inavlid data")            
          }
          else {
            const form= new FormData
            form.append("productname",product.productname)
            form.append("brand",product.brand)
            form.append("color",product.color)
            form.append("material",product.material)
            form.append("fit",product.fit)
            form.append("collar",product.collar)
            form.append("sleeves",product.sleeves)
            form.append("occassion",product.occassion)
            form.append("discount",product.discount)
            form.append("price",product.price)
            form.append("image",product.image)
            form.append("productinfo",product.productinfo)
            
            
            putProduct(header,pid,form).then((res)=>{
              // console.log(res.data)
              setProductConState(res)
              toast.warning("Product added")
              handleClose()
    
            }).catch((error)=>{
              console.log(error.response?.data)

            }) 
           }
          
    
    
        }
        const mandp={
          margin:"0px",
          padding:"0px"
        }
    
        const mtitle={
            backgroundColor:"#207c49",
            fontSize:"24px",
            fontWeight:"bold",
            color:"white"
        }
        const mfooter={
            backgroundColor:"rgb(225, 220, 220)",
            display:"flex",
            justifyContent:"space-between",
            
        }
        
        const mbody={
            backgroundColor:"rgb(239,234,234)"
            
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
    <>
       <Button variant="primary" className="p-2" style={{marginLeft:"15px"}}  onClick={handleShow}>
    Update 
  </Button>

  <Modal show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Update Product</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label style={mandp}>Product Name</Form.Label>
                    <Form.Control style={mborder} type="text" placeholder="Product Name" autoFocus onChange={(e)=>{setProduct({...product,productname:e.target.value})}} value={product.productname?product.productname:""}/>
                    </Form.Group>

                  <div>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Brand</Form.Label>
                    <Form.Control style={mifield} type="text" placeholder="Brand" autoFocus onChange={(e)=>{setProduct({...product,brand:e.target.value})}} value={product.brand?product.brand:""}/>
                    </Form.Group>
                   
                    </div>
                    <div style={mcontainer}>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Product Details</Form.Label>
                    <Form.Control style={mifield}  type="text" placeholder="Material" autoFocus  onChange={(e)=>{setProduct({...product,material:e.target.value})}} value={product.material?product.material:""}/>
                    </Form.Group>
                    <Form.Group className="mt-4 mb-2" controlId="exampleForm.ControlInput1">
                    <Form.Control  style={mifield}  type="text" placeholder="Fit" autoFocus  onChange={(e)=>{setProduct({...product,fit:e.target.value})}} value={product.fit?product.fit:""}/>
                    </Form.Group>
                    </div>

                    <div style={mcontainer}>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">                
                    <Form.Control style={mifield} type="text" placeholder="Collar" autoFocus  onChange={(e)=>{setProduct({...product,collar:e.target.value})}}  value={product.collar?product.collar:""}/>
                    </Form.Group>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">                   
                    <Form.Control style={mifield} type="text" placeholder="Sleeves" autoFocus  onChange={(e)=>{setProduct({...product,sleeves:e.target.value})}} value={product.sleeves?product.sleeves:""}/>
                    </Form.Group>
                    </div>
                    <div style={mcontainer}>
                    <Form.Group className="mb-2 mt-1" controlId="exampleForm.ControlInput1">
                    <Form.Control style={mifield} type="text" placeholder="Occassion" autoFocus  onChange={(e)=>{setProduct({...product,occassion:e.target.value})}} value={product.occassion?product.occassion:""}/>
                    </Form.Group>
                    <Form.Group className="mb-2 mt-1" controlId="exampleForm.ControlInput1">
                    <Form.Control style={mifield} type="text" placeholder="Color" autoFocus  onChange={(e)=>{setProduct({...product,color:e.target.value})}} value={product.color?product.color:""}/>
                    </Form.Group>
                    </div>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Discount</Form.Label>
                    <Form.Control style={mborder} type="integer" placeholder="Discount" autoFocus  onChange={(e)=>{setProduct({...product,discount:e.target.value})}} value={product.discount?product.discount:""}/>
                    </Form.Group>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Price</Form.Label>
                    <Form.Control style={mborder} type="integer" placeholder="Price" autoFocus  onChange={(e)=>{setProduct({...product,price:e.target.value})}} value={product.price?product.price:""}/>
                    </Form.Group>
                    <Form.Group className="mb-1" controlId="exampleForm.ControlInput1">
                    <Form.Label  style={mandp}>Image</Form.Label>
                    <Form.Control style={mborder} type="file" placeholder="Image" autoFocus  onChange={(e)=>{setProduct({ ...product, image: e.target.files[0] })}}/>
                    </Form.Group>
                    
                    <Form.Group   controlId="exampleForm.ControlTextarea1">
                    <Form.Label  style={mandp}>Product info</Form.Label>
                    <Form.Control style={mborder}  as="textarea" rows={2} onChange={(e)=>{setProduct({...product,productinfo:e.target.value})}} value={product.productinfo?product.productinfo:""}/>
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
  </Modal>
  </>
  )
}

export default Aupdateproduct
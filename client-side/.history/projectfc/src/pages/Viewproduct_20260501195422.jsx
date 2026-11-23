import React from 'react'
import { useState,useEffect,useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { getOneProduct } from '../services/fetchApi';
import { productContext } from '../contextApi/UserContext';



function Viewproduct({pid}) {
    const [product,setProduct]=useState({})
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const {productConState}=useContext(productContext)
    useEffect(()=>{
      getOneProduct(header,pid).then((res)=>{
          console.log(res.data)
          setProduct(res.data)

        }).catch((error)=>{
          console.log(error.response?.data)
        }) 
      },[productConState])
          // console.log(pid)
      
      // console.log(product)


    const [show, setShow] = useState(false);
       
           const handleClose = () => setShow(false);
           const handleShow = () => setShow(true);
   const [hover,setHover]=useState(null)
   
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
                    margin:"0px",
                    padding:"0px 10px 15px 15px"
                
                  
                   
                 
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
               width:"80%",
           
             
             }
   
             const tstyle1={
              
              backgroundColor:"rgb(197, 195, 195,0.8)",
              borderBottom:"1px solid #ddd",
              textAlign:"center",
              fontSize:"17px",
              // boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)",
              // backdropFilter:"blur(25px)"
              borderRadius:"5px"
              
            }

         const  tdpad={ 
          paddingTop:"5px",
          paddingBottom:"5px"
        }
        const tstyle={ 
              backgroundColor:"rgb(239,234,234,0.4)",
              
               fontSize:"17px",
               textAlign:"center",
              
             }
             const  trhstyle={backgroundColor:"white",color:"rgb(65, 147, 111)",textTransform:"capitalize",transform:"scale(1.1)"}

   
         
  return (
  
    
    <> <Button variant="primary" style={{border:"none",backgroundColor:"#f3f3f3"}}  onClick={handleShow}>
    View
  </Button>

  <Modal  show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Product Details</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
                <Form >
        <div style={mdiv}>
                   
                    <div style={tdiv}>
                    <table style={{minWidth:"100%",borderRadius:"10px"}} > 
                      <tbody>
                      <tr><th></th><th></th><th style={{color:"rgb(239,234,234)"}}>-----------------------</th></tr>
                         <tr style={{...tstyle1,...(hover===1?trhstyle:{})}} onMouseEnter={()=>{setHover(1)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} > Name </td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.productname}</td></tr>
                     <tr style={{...tstyle,...(hover===2?trhstyle:{})}} onMouseEnter={()=>{setHover(2)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} >Brand</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.brand}</td></tr>
                     <tr style={{...tstyle1,...(hover===3?trhstyle:{})}} onMouseEnter={()=>{setHover(3)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad}  >Material</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.material}</td></tr>
                     <tr style={{...tstyle,...(hover===5?trhstyle:{})}} onMouseEnter={()=>{setHover(5)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} >Fit</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.fit}</td></tr>
                     <tr style={{...tstyle1,...(hover===6?trhstyle:{})}} onMouseEnter={()=>{setHover(6)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} >Collar</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.collar}</td></tr>
                     <tr style={{...tstyle,...(hover===7?trhstyle:{})}} onMouseEnter={()=>{setHover(7)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} >Sleeves</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.sleeves}</td></tr>
                     <tr style={{...tstyle1,...(hover===8?trhstyle:{})}} onMouseEnter={()=>{setHover(8)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad}  >Occassion</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>nil</td></tr>
                     <tr style={{...tstyle,...(hover===9?trhstyle:{})}} onMouseEnter={()=>{setHover(9)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad}  >Color</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.color}</td></tr>
                     <tr style={{...tstyle1,...(hover===10?trhstyle:{})}} onMouseEnter={()=>{setHover(10)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad}  >Discount</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.discount}</td></tr>
                     <tr style={{...tstyle,...(hover===11?trhstyle:{})}} onMouseEnter={()=>{setHover(11)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad} > Price</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.price}</td></tr>                    
                     <tr style={{...tstyle1,...(hover===12?trhstyle:{})}} onMouseEnter={()=>{setHover(12)}} onMouseLeave={()=>{setHover(null)}} ><td style={tdpad}  >Product_Info</td><td style={tdpad} ><span>:</span></td><td style={tdpad}>{product.productinfo?<span>{product.productinfo}</span>:"nil"}</td></tr>                    
                     </tbody>
                     </table>
                    </div>
                    <div style={{marginLeft:"15px",marginTop:"27px",width:"300px",height:"250px"}}>
                    <img src={product.image} alt="images" width="100%" height="100%" objectfit="cover" />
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

export default Viewproduct
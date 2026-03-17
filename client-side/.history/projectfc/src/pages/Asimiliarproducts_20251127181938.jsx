import React from 'react'
import { useState,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { everyProduct,similarProducts } from '../services/fetchApi';



function Asimiliarproducts({pid}) {
  
    const [show, setShow] = useState(false);
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
      const header={"Authorization":`Token ${localStorage.getItem("token")}`}
      const [product,setProduct]=useState([])

      useEffect(()=>{

        everyProduct(header).then((res)=>{
          // console.log(res.data)





          setProduct(res.data)
        })
        
        
        
        
        
        
        
      },[])
      
      // console.log(product)

      
    //   const [hover, setHover]=useState(false);
    //   const [trhover, setTrhover]=useState(null);
    //   const mandp={
    //     margin:"0px",
    //     padding:"0px"
    //   }
      
      const mtitle={
        backgroundColor:"#207c49",
        fontSize:"24px",
        fontWeight:"bold",
        color:"white",
        width:"590px"
      }
      const mfooter={
        backgroundColor:"rgb(225, 220, 220)",
                    display:"flex",
                    justifyContent:"space-between",
                    width:"590px"
                    
                  }
                  
        const mbody={
            width:"590px",
            margin:"0px",
            padding:"10px",
            backgroundColor:"rgb(235,228,228)"
        }
        //   const mborder={
            //     // width:"100px"
            //     borderRadius:"5px",
            //     boxShadow:"3px 3px 10px 2px rgb(215, 203, 203)"
            //   }
            
            const mdiv={
                maxHeight:"70vh",
                overflowY:"scroll",
                overflowX:"hidden",
                border:"3px solid grey",
                borderRadius:"10px 0px 10px 10px",
                padding:"10px",
                backgroundColor:"white",              
                boxShadow:"0px 3px 20px 3px rgb(110, 103, 103)",
                paddingBottom:"20px",
                
              
            }
            
            //   const tdiv ={
            //     width:"90%",
            //     marginRight:"10px",
            //     marginLeft:"15px"  
            //   }
            //   const theadstyle={
            //     color:"rgb(235,228,228)"}
    
            //   const tstyle1={
          
            //     backgroundColor:"rgb(243, 243, 243,0.3)",
            //     borderBottom:"1px solid #ddd",
            //     textAlign:"center",
            //     fontSize:"17px",
            //     boxShadow:"3px 3px 20px 1px rgb(215, 203, 203)",
            //     // backdropFilter:"blur(25px)"
            //     borderRadius:"5px"
                
            //   }
              
             
            //   const tstyle={
            //     fontSize:"17px",
            //     textAlign:"center",
            //     borderRadius:"5px",
            //     transition:" transform 0.3s ease-out "
               
            //   }
    
    
            //   const imgstylebase={transition:" transform 0.3s ease "}
            //   const imgstyle= hover? {
            //         transform:"scale(1.06)"} :{}
            //   const  trhstyle={backgroundColor:"rgb(225, 220, 220)",color:"rgb(65, 147, 111)",textTransform:"capitalize",transform:"scale(1.1)"}
    
          
                //   const row=["apple","orange","pineaple","pappaya","mango","jackfruit","grape","lemon"];




                // Checkbox Example with List of Objects
            const checkcontainer={marginBottom:"10px",padding:"10px 0px 0px 8px"}
                     const [selectedItem, setSelectedItem] = useState({}); // Object to store selected items
                
                   
                   
                     const handleCheckbox = (e) => {
                       const { name, checked, dataset } = e.target;
                       console.log(name,checked,dataset)
                       const uniqueKey = `${dataset.id}-${name}`;
                   
                       setSelectedItem((prev) => ({
                         ...prev,
                         [uniqueKey]: checked, // Add or remove item based on checkbox state
                       }));
                     };
                  //  console.log(selectedItem)
                     const handleSubmmit = () => {
                       const selected = Object.keys(selectedItem)
                       const y =selected.filter((key) => selectedItem[key]);
                       const listofitems=product.filter((obj)=>{
                                 return y.includes(`${obj.id}-${obj.productname}-${obj.brand}`)
                        
                
                       })
                       similarProducts(header,pid,listofitems).then((res)=>{
                        console.log(res.data)
                       }).catch((error)=>{
                        console.log(error.response?.data)
                       })
                       console.log("Selected Item:",listofitems); // Logs the selected item IDs or names
                       handleClose()
                     };
          
  return (
    <>
    <Button variant="primary" style={{border:"none",backgroundColor:"#f3f3f3",padding:"10px 0px"}}  onClick={handleShow}>
    Similar products
  </Button>

  <Modal  show={show} onHide={handleClose} >
    
    <Modal.Header closeButton style={mtitle}>
      <Modal.Title >Product List</Modal.Title>
    </Modal.Header>
    <Modal.Body style={mbody}>
        
        <div style={mdiv}>


            {product.map((res) => (
              <div key={res.id} style={{...checkcontainer,...{backgroundColor:res.id%2===0?"rgb(197, 195, 195,0.8)":"rgb(239,234,234,0.4)"}}}>
                  <div style={{display:"inline-block" ,width:"90%"}}>
                  <label style={{textTransform:"capitalize"}}>{res.productname}-{res.brand}-{res.color}</label>
                </div>
                <input
                  type="checkbox"
                  data-id={res.id}
                  name={`${res.productname}-${res.brand}`} // Using `name` for identification
                  checked={!!selectedItem[`${res.id}-${res.productname}-${res.brand}`]} // Boolean value to reflect state
                  onChange={handleCheckbox}
                />
              </div>
            ))}
      
                </div>
                    
                  
                   {/* <div style={tdiv}>
                   <table style={{minWidth:"100%",borderCollapse:"collapse"}} > 
                     <tbody>
                     <tr><th style={theadstyle}>category</th><th style={theadstyle}>:</th> <th style={theadstyle}>item</th></tr>
                     {
                      row?
                      row.map((item,index)=>{
                      return (<tr key={index} style={{...tstyle,...(trhover===index ? trhstyle:{}),...{backgroundColor:index%2===0?"rgb(197, 195, 195,0.3)":"rgb(239,234,234,0.3)"}}} onMouseEnter={()=>{setTrhover(index)}} onMouseLeave={()=>{setTrhover(null)}} ><td  style={{padding:"4px 2px"}} >Brand</td><td ><span>:</span></td><td><span>{item}</span></td></tr>)                        
                       })
                       :
                       <h2>no data</h2>                      
                     }
                     </tbody>
                    </table>
                   </div>
                   <div style={{width:"400px", height:"200px",overflow:"hidden",marginLeft:"5px",marginRight:"10px",marginTop:"27px"}}> */}
                   {/* <img style={{...imgstyle,...imgstylebase}} src="./images/signupbg.jpg" alt="images" height="100%" width="100%" objectfit="cover" onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}} /> */}
                   {/* </div>  
                   
                   */}
                   {/* <h2>Checkbox Example with List of Objects</h2> */}
        
    </Modal.Body>
    <Modal.Footer style={mfooter}>
            <Button  variant="danger" onClick={handleSubmmit}>
                    Submit
                </Button>
                <Button style={{padding:" 8px 22px"}} variant="secondary" onClick={handleClose}>
                    Back
                </Button>            
    </Modal.Footer>
  </Modal>
    </>
  )
}

export default Asimiliarproducts
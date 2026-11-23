import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react'
import { Link,useParams } from 'react-router-dom'
import { bagOrderRCreation,getUserBItems,customerOrder,bOConnection,copyingBag,clearBagItems} from '../services/fetchApi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function Bagpayment() {
    
    const {aid}=useParams()
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const userProfileId=localStorage.getItem("upid")
    const [bitems,setBitems]=useState([])
    const [bTotal,setBTotal]=useState({})
    const [orderData,setOrderData]=useState({payment_method:"",total_amount:"",puser:""})
    const nav=useNavigate()

    useEffect(()=>{
        getUserBItems(header,userProfileId).then((res)=>{
            console.log(res.data)
            setBitems(res.data)
                if(res.data.length>0){
                    let item
                    let gamount=0
                    for(let i=0;i<res.data.length;i++){
                        item=res.data[i]     
                        gamount+=item.total_amount                         
                            }                        
                         // console.log(gamount)
                    setOrderData({...orderData,total_amount:gamount+20,puser:userProfileId,address:aid})
            }
            const total=res.data.reduce((sum,product)=>{
                    const mrp=product.total_amount+product.damount || 0
                    const discount=product.damount || 0
                    return{

                        tmrp:sum.tmrp+mrp,
                        tdiscount:sum.tdiscount+discount
                    }
                },{tmrp:0,tdiscount:0})
                setBTotal(total)



        })
    },[])
    const x=bitems

    console.log(bitems)
    console.log(bTotal)

            console.log(orderData)

    const [hover,setHover]=useState(false)
    const [selectedOption,setSelectedOption]=useState("")
    const [paydiv,setpaydiv]=useState("first")
    
    
    
    const [bagOrder,setBagOrder]=useState({})


    const paymentMethod=(mode)=>{

        setOrderData({...orderData,payment_method:mode})

    }
    console.log(orderData)

    const placeOrder=()=>{


        customerOrder(header,orderData).then((order)=>{
            console.log(order.data)
            toast.success("Order Placed")
            const orderid=order.data.id
            return bOConnection(header,orderid) 


        }).then(()=>{
           return copyingBag(header,userProfileId)

        }).then(()=>{
           return clearBagItems(header,userProfileId)

        }).then(()=>{
            toast.success("completed successfully")
            nav("/home")

           }).catch((error)=>{
            console.error("error in placing order",error)
        })

    }















  return (
    <>
        <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>

     <div style={{marginLeft:"19%",width:"42%",paddingRight:"1.3%",paddingTop:"2.1%"}}>
        <div style={{width:"100%",paddingTop:"2.1%",padding:"1.6% 2.1%",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px"}}>
            <div style={{ display:"flex"}}>
                < i style={{marginTop:"2px"}} className='bx  bx-star'  ></i>                                
                <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"10px",marginLeft:"5px"}}>Bank Offers</p>
            </div>
            <p style={{fontSize:"12px",marginBottom:"7px",marginLeft:"17px"}}>10% min discount on Federal Bank Credit Cards on a spen of 3000 Rs</p>
            <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"0px",marginLeft:"18px",color:"rgb(20,205,168)"}}>Show More</p>
        </div>

        <div style={{margin:"20px 2px"}}>
            <p style={{fontSize:"15px",fontWeight:"500",color:"rgb(23, 24, 24)",marginBottom:"0px"}}>Choose Payment Mode</p>                        
        </div>

             {/* #######################################################################################################         */}

        <div style={{width:"100%",height:"400px",marginTop:"3%",backgroundColor:"rgb(244,244,245)", display:"flex",border:"1px solid rgb(244,244,245)"}}>
            <div style={{width:"320px",height:"400px",backgroundColor:""}}>
                <div style={{height:"55px",display:"flex",alignItems:"center",backgroundColor:paydiv==="first"?"white":"rgb(244,244,245)",borderLeft:paydiv==="first"?"5px solid rgb(20,205,168)":"5px solid rgb(244,244,245)",borderBottom:"1px solid lightgrey"}} onClick={()=>{setpaydiv("first")}}>
                    < i style={{marginLeft:"10px"}} className='bx  bx-star'  ></i> 
                    <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"10px"}}>Recommended</span>
                </div>

                <div style={{height:"55px",display:"flex",alignItems:"center",backgroundColor:paydiv==="second"?"white":"rgb(244,244,245)",borderLeft:paydiv==="second"?"5px solid rgb(20,205,168)":"5px solid rgb(244,244,245)",borderBottom:"1px solid lightgrey"}} onClick={()=>{setpaydiv("second")}}>
                    < i style={{marginLeft:"10px"}} className='bx  bx-wallet-alt'  ></i>
                    <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"10px"}}>Cash On Delivery</span>
                </div>

                <div style={{height:"55px",display:"flex",alignItems:"center",backgroundColor:paydiv==="third"?"white":"rgb(244,244,245)",borderLeft:paydiv==="third"?"5px solid rgb(20,205,168)":"5px solid rgb(244,244,245)",borderBottom:"1px solid lightgrey"}} onClick={()=>{setpaydiv("third")}}>
                    < i  style={{marginLeft:"10px"}} className='bx  bx-credit-card'  ></i>
                    <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"10px"}}>Credit/Debit Card</span>
                </div>

                <div style={{height:"55px",display:"flex",alignItems:"center",backgroundColor:paydiv==="fourth"?"white":"rgb(244,244,245)",borderLeft:paydiv==="fourth"?"5px solid rgb(20,205,168)":"5px solid rgb(244,244,245)",borderBottom:"1px solid lightgrey"}} onClick={()=>{setpaydiv("fourth")}}>
                    <div style={{width:"20px",height:"15px",marginTop:"-12px",marginLeft:"9px"}}>
                        <img src="/images/upi_logo.webp" alt="image" width="100%" height="100%" />
                    </div>                                      
                    <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"6px"}}>UPI</span>
                </div>
                <div style={{height:"55px",display:"flex",alignItems:"center",backgroundColor:paydiv==="fifth"?"white":"rgb(244,244,245)",borderLeft:paydiv==="fifth"?"5px solid rgb(20,205,168)":"5px solid rgb(244,244,245)",borderBottom:"1px solid lightgrey"}} onClick={()=>{setpaydiv("fifth")}}>
                    < i style={{marginLeft:"10px"}} className='bx  bx-globe'  ></i>    
                    <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"10px"}}>Net Banking</span>
                </div>

            </div>
                                
                {paydiv==="first"?
                    (<div style={{width:"100%",backgroundColor:"white",height:"100%"}}>
                        <div style={{height:"55px",display:"flex",alignItems:"center",borderBottom:"1px solid lightgrey",backgroundColor:"white"}}>
                            <span style={{fontSize:"16px",fontWeight:"500",marginLeft:"20px"}}>Recommended Payment Options</span>
                        </div>
                        <div style={{height:"70px",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500",borderBottom:selectedOption==="option1"?"none":"1px solid lightgrey",backgroundColor:"white"}}>
                            <div>
                                <label>
                                    <input style={{marginRight:"10px",position:"relative",top:"1px"}}
                                    type="radio" value="option1" checked={selectedOption === "option1"} onChange={(e) => setSelectedOption(e.target.value)}/> HDFC Bank
                                </label>
                            </div>
                                        
                            <div style={{width:"35px",height:"35px",marginTop:"0px",marginLeft:"9px",border:"1px solid grey",paddingTop:"1%",borderRadius:"50%"}}>
                                    <img src="/images/upi_logo.webp" alt="image" width="90%" height="60%" />
                            </div>
                        </div>

                        {selectedOption==="option1"?
                        <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>   
                        <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now</div>
                        </Link>
                        :
                        ""
                        }
                        <div style={{height:"70px",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                            <div>
                                <label>
                                    <input style={{marginRight:"10px",position:"relative",top:"1px"}}
                                        type="radio" value="option2" checked={selectedOption === "option2"} onChange={(e) =>{ setSelectedOption(e.target.value);paymentMethod("COD")}}/>Cash On Delivery
                                </label>
                            </div>
                            <div style={{width:"35px",height:"35px",marginTop:"0px",marginLeft:"9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                            </div>
                        </div>
                                
                        { selectedOption==="option2"?
                        <button style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}  onClick={placeOrder}>PLACE ORDER</button>
                        :
                        ""
                        }        
                    </div>)
                    : paydiv==="second"?
                    (<div style={{width:"100%",backgroundColor:'white',height:"100%"}}>           
                        <div style={{height:"55px",display:"flex",alignItems:"center",borderBottom:"1px solid lightgrey",backgroundColor:"white"}}>
                            <span style={{fontSize:"16px",fontWeight:"500",marginLeft:"20px"}}>Cash On Delivery</span>
                        </div>
                        <div style={{height:"70px",display:"flex",justifyContent:"space-between",alignItems:"center",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                            <div>
                                <label>
                                    <input style={{marginRight:"10px",position:"relative",top:"1px"}}
                                            type="radio" value="optioncod" checked={selectedOption === "optioncod"} onChange={(e) => setSelectedOption(e.target.value)} /> Cash On Delivery
                                </label>
                            </div>
                            <div style={{width:"35px",height:"35px",marginTop:"0px",marginLeft:"9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                            </div>
                        </div>
                        { selectedOption==="optioncod"?
                        <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>PLACE ORDER</div>
                        :
                        ""
                        }
                        </div>)
                        :paydiv==="third"?
                        (<div style={{width:"100%",backgroundColor:'white',height:"100%"}}> 
                            <div style={{height:"55px",borderBottom:"1px solid lightgrey",backgroundColor:"white",display:"flex",alignItems:"center"}}>
                                <span style={{fontSize:"16px",fontWeight:"500",marginLeft:"20px"}}>Credit/Debit Card</span>
                            </div>
                            <div style={{padding:"0px 35px"}}>
                                <p style={{marginTop:"1%",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"23px",left:"12px",backgroundColor:"white",width:"fit-content"}}>Card Number</p>
                                <input type="text" style={{width:"100%",height:"9%",padding:"7px 0px 7px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} />
                                <p style={{marginBottom:"7px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"14px",left:"12px",backgroundColor:"white",width:"fit-content"}}>Name On Card</p>
                                <input type="text" style={{width:"100%",height:"9%",padding:"7px 0px 7px 12px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} />
                                <div style={{display:"flex" ,gap:"20px",marginTop:"7px"}}>
                                    <div>
                                        <p style={{margin:"0px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"8px",left:"12px",backgroundColor:"white",width:"fit-content"}}>Validity</p>
                                        <input type="text" style={{width:"200px",height:"38px",padding:"7px 0px 7px 12px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} />  
                                    </div>
                                    <div>
                                        <p style={{margin:"0px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"8px",left:"12px",backgroundColor:"white",width:"fit-content"}}> CVV</p>
                                        <input type="text" style={{width:"100%",height:"38px",padding:"7px 0px 7px 12px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} />
                                    </div>
                                </div>
                                <div style={{width:"100%",margin:"22% 0px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>PLACE ORDER                                   
                                </div>
                            </div>                       
                        </div>)
                            :paydiv==="fourth"?
                            (<div style={{width:"100%",backgroundColor:'white',height:"100%"}}>
                                <div style={{height:"55px",borderBottom:"1px solid lightgrey",backgroundColor:"white",display:"flex",alignItems:"center"}}>
                                    <span style={{fontSize:"16px",fontWeight:"500",marginLeft:"20px"}}>Pay using UPI</span>
                                </div>
                                <div style={{height:"70px",display:"flex",alignItems:"center",borderBottom:selectedOption==="optionupi1"?"none":"1px solid lightgrey",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                    type="radio" value="optionupi1" checked={selectedOption === "optionupi1"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>Scan & Pay</label>
                                </div>
                                { selectedOption==="optionupi1"?
                                <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now
                                </div>
                                :
                                ""
                                }
                                <div style={{height:"70px",display:"flex",alignItems:"center",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                        type="radio" value="optionupi2" checked={selectedOption === "optionupi2"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>Enter UPI ID </label>
                                </div>
                                { selectedOption==="optionupi2"?<div style={{width:"85%",margin:"2px 0px 15px 27px"}}>
                                <div style={{marginBottom:"15px"}} >
                                    <p style={{margin:"0px",padding:"0px",color:"rgb(126,129,140)",fontSize:"11px",position:"relative",top:"9px",left:"12px",backgroundColor:"white",width:"fit-content"}}>Card Number</p>
                                    <input type="text" style={{width:"100%",height:"9%",padding:"7px 0px 7px 14px",border:"1px solid rgb(182, 184, 193)",borderRadius:"3px"}} />
                                </div>
                                <div style={{width:"100%",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now</div>
                                </div>
                                 :
                                 ""
                                }  
                            </div>)
                            :
                            (<div style={{width:"100%",backgroundColor:'white',height:"100%"}}>
                                <div style={{height:"55px",display:"flex",alignItems:"center",borderBottom:"1px solid lightgrey",backgroundColor:"white"}}>
                                    <span style={{fontSize:"16px",fontWeight:"500",marginLeft:"20px"}}>Net Banking</span>
                                </div> 
                                    <div style={{height:"70px",display:"flex",alignItems:"center",borderBottom:selectedOption==="optionnet1"?"none":"1px solid lightgrey",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                    type="radio" value="optionnet1" checked={selectedOption === "optionnet1"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>Axis Bank</label>
                                </div>
                                { selectedOption==="optionnet1"?
                                <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now
                                </div>
                                :
                                ""
                                }
                                    <div style={{height:"70px",display:"flex",alignItems:"center",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500",borderBottom:selectedOption==="optionnet2"?"none":"1px solid lightgrey",backgroundColor:"white"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                    type="radio" value="optionnet2" checked={selectedOption === "optionnet2"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>HDFC</label>
                                </div>
                                { selectedOption==="optionnet2"?
                                <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now
                                </div>
                                :
                                ""
                                }
                                    <div style={{height:"70px",display:"flex",alignItems:"center",borderBottom:selectedOption==="optionnet3"?"none":"1px solid lightgrey",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                    type="radio" value="optionnet3" checked={selectedOption === "optionnet3"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>ICICI</label>
                                </div>
                                { selectedOption==="optionnet3"?
                                <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now
                                </div>
                                :
                                ""
                                }
                                    <div style={{height:"70px",display:"flex",alignItems:"center",backgroundColor:"white",padding:"0px 20px 0px 25px",fontSize:"14px",fontWeight:"500"}}>
                                    <input style={{marginRight:"0px",position:"relative"}}
                                    type="radio" value="optionnet4" checked={selectedOption === "optionnet4"} onChange={(e) => setSelectedOption(e.target.value)} />
                                    <div style={{width:"35px",height:"35px",marginTop:"0px",margin:"0px 9px",border:"1px solid grey",borderRadius:"50%",paddingTop:"5px"}}>
                                        < i style={{marginLeft:"5px",fontSize:"24px"}} className='bx  bx-wallet-alt'  ></i>
                                    </div>
                                    <label>SBI</label>
                                </div>
                                { selectedOption==="optionnet4"?
                                <div style={{width:"87%",marginLeft:"6%",marginBottom:"12px",padding:"2%",color:hover?"rgb(52, 175, 109)":"white",backgroundColor:hover?"white":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>Pay Now
                                </div>
                                :
                                ""
                                }



 
                            </div>)
                            }
        </div>

        {/* ================================================================================================== */}
    
                        <div style={{display:"flex", justifyContent:"space-between",padding:"2%",margin:"5.1% 0px",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px"}}>
                            <div style={{paddingTop:"5px"}} >
                                < i style={{position:"relative",top:"1px",fontSize:"16px"}}  className='bx  bx-bookmark'  ></i> 
                                <span style={{fontSize:"14px",fontWeight:"500",marginLeft:"5px"}}>Have A Gift Card?</span>
                            </div>
                            <p style={{fontSize:"11px",fontWeight:"700" ,paddingTop:"1.5%",color:" rgba(54, 55, 58, 0.84)"}}>APPLY GIFT CARDS</p>
                        </div>
                    </div>
                        <div style={{backgroundColor:"rgb(182, 184, 193)",height:"1px",margin:"5% 15%"}}></div>
    
    
    
    
    
                <div style={{width:"370px",position:"absolute",right:"210px",height:"77%",top:"105px",paddingLeft:"1.5%",borderLeft:"1px solid rgb(182, 184, 193) "}}>
    
                   
    
    
                    <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingBottom:"1%"}}>
                        <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",margin:"1px 0px 20px 0px",marginBottom:"20%"}}>PRICE DETAILS</p>
                       
                        <div style={{display:"flex",justifyContent:'space-between'}}>
                            <p style={{fontSize:"14px",lineHeight:"1.2"}}>Total MRP</p>
                            <span> {bTotal.tmrp} Rs</span>
                        </div>
    
                        <div  style={{display:"flex",justifyContent:'space-between'}}>
                            <p style={{fontSize:"14px",lineHeight:"1.2"}}>Discount on MRP</p>
                            <span>-{bTotal.tdiscount} Rs</span>
                        </div>
    
                        <div  style={{display:"flex",justifyContent:'space-between'}}>
                            <p style={{fontSize:"14px",lineHeight:"1.2"}}>Coupon Discount</p>
                            <span style={{fontSize:"14px",color:"rgb(20,205,168)"}}>Apply Coupon</span>
                        </div>
    
                        <div style={{display:"flex",justifyContent:'space-between'}}>
                            <div style={{display:"flex" ,gap:"3%",width:"75%"}} >                  
                                 <p style={{marginTop:"4px",fontSize:"14px",lineHeight:"1.2"}}>Platform Fee</p><span style={{color:"rgb(20,205,168)"}}>Know More</span>
                            </div>
                            <span>20 Rs</span>
                        </div>
    
                        <div  style={{display:"flex",justifyContent:'space-between'}}>
                            <div style={{display:"flex" ,gap:"3%",width:"75%"}} >
                                <p style={{marginTop:"4px",fontSize:"14px",lineHeight:"1.2"}}>Shipping Fee</p><span style={{color:"rgb(20,205,168)"}}>Know More</span>
                            </div>
                            <span>FREE</span>
                        </div>
                       
                    </div>
    
                 <div style={{display:"flex",justifyContent:'space-between',margin:"10px 0px 10px 0px"}}>
                            <p style={{fontSize:"14px",fontWeight:"500",color:"rgb(23, 24, 24)",marginBottom:"0px"}}>Total Amount</p>
                            <span>{bTotal.tmrp-bTotal.tdiscount+20} Rs</span>
                        </div>
                      
                </div>
    </>
  )
}

export default Bagpayment
import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect,useContext } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { onedeleteBagItem,wishedProducts,deleteAllBagItem } from '../services/fetchApi'
import { toast } from 'react-toastify'
import BPcount from './BPcount'
import BagAddressModal from './BagAddressModal'
import { getUserBItems,getUserDefaultAddress} from '../services/fetchApi'
import { bagContext } from '../contextApi/UserContext'


function Bag() {
    const {setBagConState}=useContext(bagContext)
    const {bagConState}=useContext(bagContext)
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const upid=localStorage.getItem("upid")
    const [bProduct,setBProduct]=useState([])
    const [bTotal,setTotal]=useState()
    // const [cData,setCData]=useState({})
    const [uDefaultAddress,setUDefaultAddress]=useState(false)
    const [hover,setHover]=useState({})

    const nav=useNavigate()

    useEffect(()=>{      
        getUserBItems(header,upid).then((res)=>{
            console.log(res.data)
            setBProduct(res.data)
            const total=res.data.reduce((sum,product)=>{
            const discount=Number(product.damount) || 0
            const price=Number(product.total_amount+product.damount) || 0
               
         return {
            tmrp:sum.tmrp+price,
            tdiscount:sum.tdiscount+discount
        }},{tdiscount:0,tmrp:0})
           setTotal(total)

        }).catch((error)=>{
            console.log(error.response?.data)
        })

        getUserDefaultAddress(header).then((res)=>{
            // console.log(res.data)
            setUDefaultAddress(res.data)
        }).catch((error)=>{
            console.log(error.response?.data)
        })

    },[bagConState])

    // console.log(uDefaultAddress)
    console.log(bProduct)
    console.log(bTotal)

    const closing=(id)=>{
            onedeleteBagItem(header,id).then((res)=>{
                console.log(res.data)
                setBagConState(res)
                toast.success("Removed")
            }).catch((error)=>{
                console.log(error.response?.data)
            })
    }

    const movewish=(d,r)=>{
        wishedProducts(header,d).then((res)=>{
            console.log(res.data)
            toast.success("Moved to wishlist")
        })

         onedeleteBagItem(header,r).then((res)=>{
                console.log(res.data)
                setBagConState(res)
            }).catch((error)=>{
                console.log(error.response?.data)
            })
    }

    const allclose=()=>{
        deleteAllBagItem(header).then((res)=>{
            setBagConState(res)
            toast.success("deleted all")
        }).catch((error)=>{
            console.log(error.response?.data)
        })
    }

    const dataCollection=(data)=>{
        setUDefaultAddress(data)
    }
    console.log(uDefaultAddress)

    // const next=()=>{
    //     nav("/bagaddress",{state:{defaultAddress:uDefaultAddress}})
    // }


  return (
    <>
     <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>


                <div style={{marginLeft:"19%",width:"42%",paddingRight:"1.3%",paddingTop:"2.1%"}}>

                    <div style={{width:"100%",backgroundColor:"rgb(20,205,168,0.1)",display:"flex",justifyContent:"space-between", padding:"2.5%",marginBottom:"1.1%",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px"}}>
                        <div style={{fontSize:"14px"}}>
                            <p style={{margin:"0px"}}>Deliver to : <span style={{fontWeight:"500"}}>{uDefaultAddress.name},673019</span></p>
                            <p style={{margin:"0px",fontSize:"12px"}}>{uDefaultAddress.hname},Vattakandy P.O Olavanna , Calicut-19</p>
                        </div>
                        <div>
                            <BagAddressModal id={upid} f={dataCollection}/>
                        {/* <button style={{backgroundColor:"transparent",color:"rgb(20,205,168)",fontSize:"11px",fontWeight:"700",width:"140px",padding:"7% ",border:"1px solid rgb(20,205,168)",borderRadius:"5px"}}>CHANGE ADDRESS</button>  */}
                        </div>



                    </div>
                    <div style={{width:"100%",paddingTop:"2.1%",padding:"1.6% 2.1%",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px"}}>
                        <div style={{ display:"flex"}}>
                            < i style={{marginTop:"2px"}} className='bx  bx-star'  ></i> 
                            
                            <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"10px",marginLeft:"5px"}}>Available Offers</p>
                        </div>
                        <p style={{fontSize:"12px",marginBottom:"7px",marginLeft:"17px"}}>10% min discount on Federal Bank Credit Cards on a spen of 3000 Rs</p>
                        <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"0px",marginLeft:"18px",color:"rgb(20,205,168)"}}>Show More</p>
                    </div>
                 
                    
                    <div style={{marginTop:"5%"}}>

                        <div style={{display:"flex",justifyContent:"space-between",fontWeight:"700",padding:"3% 3% 3% 0.3%"}}>
                            <p style={{margin:"0px"}}>ITEMS SELECTED</p>
                            <div style={{display:"flex",fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",position:"relative",bottom:"2px"}}>
                                <button style={{padding:"5px 35px 5px 0px",backgroundColor:"transparent",border:"none",fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)"}} onClick={allclose}>REMOVE</button>
                                <div style={{border:"none",borderLeft:"1px solid rgb(182, 184, 193) ",padding:"5px 0px 5px 35px"}}>MOVE TO WHISLIST</div>
                            </div>
                        </div>

                        {/* aaaaaaa */}
                        {
                            bProduct.length>0?
                            bProduct.map((res)=>(
                                
                                
                                <div key={res.id} style={{display:"flex",padding:"1.5%",position:"relative",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px",marginBottom:"1.3%",gap:"1.5%"}}>                          
                               
                                    <Link to={`/detailedproduct/${res.fproduct.id}`}>
                                    <div style={{width:"110px",height:"145px",backgroundColor:'lightgray',marginRight:"1.5%"}}>
                                        <img src={`http://127.0.0.1:8000${res.fproduct.image}`} alt="image not available" width="100%" height="100%"  />
                                    </div>
                                    </Link>
                        
                                    <div>
                                        <p style={{margin:"0px",marginBottom:"1px",fontSize:"14px",fontWeight:"500",textTransform:"capitalize"}}>{res.fproduct.brand}</p>
                                        <p style={{margin:"0px",fontSize:"14px",lineHeight:"1.2"}}>Men Brand Logo Polo Collar T-shirt</p>
                                        <div style={{marginTop:"10px",marginBottom:"8px"}}>
                                            <span style={{backgroundColor:'lightgrey',padding:"1px 6px",fontSize:"14px",fontWeight:"500",marginRight:"1px"}}>Size: {res.size}</span>
                                            {res.id && < BPcount m={res.id}/>}
                                            <span style={{backgroundColor:'lightgrey',padding:"1px 3% 1px 0px",fontSize:"14px",fontWeight:"500",marginRight:"1px"}}>{res.count}</span>
                                           {/* <span style={{padding:"0px",margin:"0px"}}> {res.count}</span> */}
                                        </div>

                                        <span style={{margin:"0px",fontWeight:"500",fontSize:"14px"}}>{res.total_amount} rs</span>


                                        {
                                            res.fproduct.discount?
                                             <span style={{color:"grey",textDecoration:"line-through",marginLeft:"10px",fontSize:"13px"}}>{res.fproduct.price*res.count} rs</span>:
                                             ""

                                        }
                                       <span style={{color:"red",marginLeft:"7px",fontSize:"13px"}}>{res.fproduct.discount?res.fproduct.discount+"%":""}</span>





                                        <p style={{marginLeft:"13px",fontSize:"13px",fontWeight:"700",marginTop:"2px"}}>14 days<span style={{fontSize:"13px", marginLeft:"5px",fontWeight:400}}>return available</span></p>
                                        < i style={{fontSize:"16px" ,position:"relative",bottom:"37px",left:"-3px"}} className='bx  bx-reply'  ></i> 


                                        <button style={{border:"none",backgroundColor:"transparent",fontSize:"21px",position:"absolute",right:"44px",top:"6px"}} onClick={()=>{movewish(res.fproduct.id,res.id)}}><i className='bx  bxs-heart'  style={{color:"rgba(205, 60, 20, 0.8)"} } ></i> </button>
                                        <button style={{border:"none",backgroundColor:"transparent",position:"absolute",top:"5px",right:"6px",width:"25px",height:"25px",padding:"0px"}} onClick={()=>{closing(res.id)}}>
                                        < i style={{fontSize:"30px"}} className='bx  bx-x'></i>
                                        </button>
                                    </div>
                                </div>




                            ))
                            :
                            <h4 style={{marginBottom:"29%"}}>No Items</h4>
                        }

                            {/* aaaaaaaaaaa */}
                    </div>

                    <div style={{display:"flex", justifyContent:"space-between",padding:"2.5%",margin:"5.1% 0px",border:"1px solid rgb(182, 184, 193)",borderRadius:"4px"}}>
                      <Link to="/wishlist" style={{textDecoration:"none",color:"black"}}>
                       <div >
                            < i style={{position:"relative",top:"1.1px",fontSize:"16px"}}  className='bx  bx-bookmark'  ></i> 
                            <span style={{fontSize:"14px",fontWeight:"500",marginBottom:"10px",marginLeft:"5px"}}>Add More From Wishist</span>
                        </div>
                    </Link> 
                        <div>< i style={{position:"relative",top:"3px",fontSize:"20px"}}   className='bx  bx-caret-right'  ></i> </div>
                    </div>
                </div>
                    <div style={{backgroundColor:"rgb(182, 184, 193)",height:"1px",margin:"5% 15%"}}></div>
            <div style={{width:"350px",position:"absolute",right:"246px",height:"77%",top:"75px",paddingTop:"2.1%",paddingLeft:"1%"}}>

                <div style={{borderBottom:"1px solid rgb(88, 101, 99)",paddingBottom:"15px"}}>
                    <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",marginBottom:"15px"}}>COUPONS</p>
                    <div style={{display:"flex", justifyContent:"space-between"}}>                  
                        <div style={{display:"flex",gap:"20px"}}>
                        < i style={{position:"relative",top:"4px"}} className='bx  bx-tag'></i> 
                        <span style={{fontSize:"14px",fontWeight:"500"}}>Apply Coupons</span>
                        </div>
                        <button style={{backgroundColor:"transparent",color:"rgb(20,205,168)",fontSize:"11px",fontWeight:"700",width:"70px",padding:"2% ",border:"1px solid rgb(20,205,168)",borderRadius:"3px",marginTop:"-5px"}}>APPLY</button>
                    </div>
                </div>


                <div style={{marginTop:"4%",paddingBottom:"4%",borderBottom:"1px solid rgb(88, 101, 99) "}}>
                     <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",marginBottom:"15px"}}>SUPPORT TRANSFORMATIVE SOCIAL WORK IN INDIA</p>
                    <p style={{fontSize:"14px",fontWeight:"500"}}>Donate and make difference</p>
                    <div style={{display:'flex',gap:"5%"}}>
                        <span style={{border:"1px solid rgb(88, 101, 99) ",borderRadius:"15px",padding:"1% 3%",fontSize:"12px",fontWeight:"500"}}>10 Rs</span>
                        <span style={{border:"1px solid rgb(88, 101, 99) ",borderRadius:"15px",padding:"1% 3%",fontSize:"12px",fontWeight:"500"}}>20 Rs</span>
                        <span style={{border:"1px solid rgb(88, 101, 99) ",borderRadius:"15px",padding:"1% 3%",fontSize:"12px",fontWeight:"500"}}>50 Rs</span>
                        <span style={{border:"1px solid rgb(88, 101, 99) ",borderRadius:"15px",padding:"1% 3%",fontSize:"12px",fontWeight:"500"}}>100 Rs</span>
                    </div>
                    <p style={{fontSize:"14px",fontWeight:"500",marginTop:"4%",color:"rgb(20,205,168)"}}>Know More</p>
                </div>


                <div style={{borderBottom:"1px solid rgb(182, 184, 193)",paddingBottom:"1%"}}>
                    <p style={{fontSize:"11px",fontWeight:"700",color:"rgb(88, 101, 99)",margin:"20px 0px"}}>PRICE DETAILS</p>
                   
                    <div style={{display:"flex",justifyContent:'space-between'}}>
                        <p style={{fontSize:"14px",lineHeight:"1.2"}}>Total MRP</p>
                        <span>{bTotal?.tmrp} Rs</span>
                    </div>

                    <div  style={{display:"flex",justifyContent:'space-between'}}>
                        <p style={{fontSize:"14px",lineHeight:"1.2"}}>Discount on MRP</p>
                        <span>-{bTotal?.tdiscount}Rs</span>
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

             <div  style={{display:"flex",justifyContent:'space-between',margin:"10px 0px 10px 0px"}}>
                        <p style={{fontSize:"14px",fontWeight:"500",color:"rgb(23, 24, 24)",marginBottom:"0px"}}>Total Amount</p>
                        <span>{bTotal?.tmrp-bTotal?.tdiscount+20} Rs</span>
                    </div>
                        <Link to={`/bagaddress/${uDefaultAddress.id}`} style={{margin:"0px",padding:"0px",textDecoration:"none"}}>
                      <div style={{width:"100%",padding:"2%",color:hover?"rgb(20,205,168)":"white",backgroundColor:hover?"white":"rgb(20,205,168)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(20,205,168)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>PLACE ORDER</div>
                        </Link>
                      
            </div>   
    </>
  )
}

export default Bag
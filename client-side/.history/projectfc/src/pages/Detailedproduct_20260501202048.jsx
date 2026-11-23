import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react'
import { Link,useParams,useNavigate } from 'react-router-dom'
import { getOneProduct,addBagItem,getLoggedUserProfile,wishedProducts} from '../services/fetchApi'
import { toast } from 'react-toastify'

function Detailedproduct() {
    const nav=useNavigate()
    const {did}=useParams()
    const userID=localStorage.getItem("user_id")
    // console.log(userId)
    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const [product,setProduct]=useState({})
    const [tempData,setTempData]=useState({})
    useEffect(()=>{
        getOneProduct(header,did).then((res)=>{
            console.log(res.data)
            setProduct(res.data)

        }).catch((error)=>{
            console.log(error.response?.data)
        })


    },[did])

    console.log(product)
    const proimage=product?.productimages || []
    const img=proimage[0]
    // console.log(img.image1)  this two ststement create errror when works
    // console.log(Object.keys(img))

    const [hover,setHover]=useState("none")
    const [sel,setsel]=useState(false)
    const [hover2,setHover2]=useState("none")
    
    const [selectedOption,setSelectedOption]=useState("")
    const addSize=(option1,value)=>{
            setsel(option1)
            const damt=product?.price?product.price*product.discount/100:0
            const tamt=product.price-damt
            setTempData({...tempData,size:value,damount:damt,total_amount:tamt})   
        }
        
        console.log(tempData)

    const addBag=()=>{

        getLoggedUserProfile(header,userID).then((res)=>{
            console.log(res.data)

            addBagItem(header,product.id,tempData).then((res)=>{
            console.log(res.data)
            nav("/bag")
        }).catch((error)=>{
            console.log(error.response?.data)
        })


        }).catch((error)=>{
            
            console.log(error.response?.data)
            toast.warning("Create Profile Account")
        })

    }



    
    const wished=(id)=>{
        

        wishedProducts(header,id).then((res)=>{
          console.log(res.data)
         
          toast.success("Added to wishlist")
        }).catch((error)=>{
          console.log(error.response?.data)

        })
      }



















    const fdate=(date)=>{

    return    new Date(date).toLocaleDateString('en-US',{year:"numeric",month:"short",day:"2-digit"})
    }

    const istyle={
        position:"relative",fontSize:"19px",color:"rgb(52, 175, 109)",margin:"0px" 
    }
    const i2style={
        fontSize:"19px",color:"white",margin:"0px"   
    }

    console.log(selectedOption)
  return (
    <>
     <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>
    
    
   
    <div style={{backgroundColor:"",height:"80px",display:'flex',alignItems:"center"}}>
        <span style={{padding:"0px 3px 0px 30px",fontWeight:"400",fontSize:"14px"}}> Home /</span>
        <span style={{padding:"0px 3px",fontSize:"14px"}}> Clothing /</span>
        <span  style={{padding:"0px 3px",fontSize:"14px"}}> Men /</span>
        <span  style={{padding:"0px 3px",fontSize:"14px",fontWeight:"500"}}> T-shirt /</span>
        <span  style={{padding:"0px 3px",fontSize:"14px",fontWeight:"500"}}> Vierdo /</span>
    </div>
    <div style={{display:"flex",border:"",padding:"0px 1% 1% 1.8%",backgroundColor:""}}>
        <div style={{display:"flex",flexWrap:"wrap",width:"58%",backgroundColor:"",gap:"9px",height:"fit-content"}}>
            <div style={{backgroundColor:"lightgrey",border:"1px solid white",width:"420px",height:"550px"}}><img src={img?.image1} alt="image" width="100%" height="100%" /></div>
            <div style={{backgroundColor:"lightgrey",border:"1px solid white",width:"420px",height:"550px"}}><img src={img?.image2} alt="image" width="100%" height="100%" /></div>
            <div style={{backgroundColor:"lightgrey",border:"1px solid white",width:"420px",height:"550px"}}><img src={img?.image3} alt="image" width="100%" height="100%" /></div>
            <div style={{backgroundColor:"lightgrey",border:"1px solid white",width:"420px",height:"550px"}}><img src={img?.image4} alt="image" width="100%" height="100%" /></div>
         
           
        </div>
        <div style={{backgroundColor:'',width:"42%",paddingLeft:"2%"}}>
            <div style={{backgroundColor:'',width:"100%",padding:"1%",lineHeight:"1",paddingBottom:"2%",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"20px",fontWeight:"700",marginTop:"0px",textTransform:"capitalize"}}>{product.brand}</p>
                <p style={{fontSize:"18px",marginTop:"0px"}}>Men Typography Printed Sleeves Oversized Cotton T-shirt</p>
                <div style={{padding:"3px 6px",display:"flex", width:"fit-content",border:"1px solid grey",height:"29px",marginTop:"0px"}}>
                    <div style={{fontSize:"15px",fontWeight:"500",padding:"2px 6px 0px 1px",borderRight:"2px solid grey",height:"20px",margin:"1px 5px 0px 0px"}}><span>{product.rating?product.rating:"4"} </span>< i style={{position:"relative",top:"1px"}} className='bx  bxs-star'  ></i> </div>
                    <div style={{fontSize:"15px",marginTop:"2px",paddingTop:"2px"}}><p>{product.ratingCount?product.ratingCount:"101"} Rating</p></div>
                </div>
            </div>

            <div style={{backgroundColor:'',width:"100%",padding:"2.5% 1% 2% 1%",lineHeight:"0.9",borderBottom:""}}>
                <p style={{fontSize:"20px",fontWeight:"700",marginTop:"0px",display:"inline-block"}}>{product.discount?product.price-product.price*product.discount/100:product.price}</p><span style={{marginRight:"1%"}}> Rs</span>
                {product.discount?
                <p style={{fontSize:"16px",color:"grey",textDecoration:"line-through",fontWeight:"600",marginTop:"0px",display:"inline-block",marginRight:"1%"}}>{product.price}</p>
                    :
                    ""

                }
                <p style={{fontSize:"16px",color:"red",fontWeight:"600",marginTop:"0px",display:"inline-block"}}>{`${product.price*product.discount/100} OFF`}</p>
                <p style={{fontSize:"14px",fontWeight:"500",color:"green"}}>inclusive of all taxes</p>
                <p style={{fontSize:"14px",fontWeight:"700",marginTop:"0px"}}>MORE COLORS</p>
                <div style={{marginTop:"3%",paddingBottom:"3%",display:"flex",gap:"8px",backgroundColor:""}}>
                    {
                    product?.similarproduct?.length>0?
                    product?.similarproduct?.map((res)=>(
                    <Link key={res.id}  to={`/detailedproduct/${res.id}`}>
                        <div style={{width:"60px",height:"780px",border:"1px solid rgb(182, 184, 193)",margin:"0px"}}>
                    <img src={res?.image} alt="image" width="100%" height="100%" />
                    </div>
                    </Link>
                    )):
                   ""
                    }
              
                </div> 
                <p style={{fontSize:"14px",fontWeight:"700",margin:"0px 35px 0px 0px",display:"inline-block"}}>SELECT SIZE</p><span style={{fontSize:"14px",fontWeight:"500",color:"rgb(52, 175, 109)"}}>SIZE CHART</span>
            </div>
            <div style={{backgroundColor:""}}>
                <label>
                        <input
                        type="radio"
                        value="S"
                        checked={selectedOption === "S"}
                        onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option1",nvalue)}}
        

                        onMouseEnter={()=>{setHover2("S")}}
                        onMouseLeave={()=>{setHover2("none")}}
                        style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="S"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option1"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                         />
                        <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option1"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"34px"}}>S</span>
                </label>
                <label>
                        <input
                        type="radio"
                        value="M"
                        checked={selectedOption === "M"}
                       onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option2",nvalue)}}

                        onMouseEnter={()=>{setHover2("M")}}
                        style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="M"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option2"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                        onMouseLeave={()=>{setHover2("none")}}
                        />
                        <span style={{marginLeft:"0px",fontSize:"16px",fontWeight:"500",color:sel==="option2"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"33px"}}>M</span>
                </label>
                <label>
                        <input
                        type="radio"
                        value="L"
                        checked={selectedOption === "L"}
                       onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option3",nvalue)}}

                        onMouseEnter={()=>{setHover2("L")}}
                        onMouseLeave={()=>{setHover2("none")}}
                        style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="L"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option3"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                        />
                        <span style={{marginLeft:"5px",fontSize:"16px",fontWeight:"500",color:sel==="option3"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"34px"}}>L</span>
                </label>
                <label>
                        <input
                        type="radio"
                        value="XL"
                        checked={selectedOption === "XL"}
                       onChange={(e) => {
                            const nvalue=e.target.value
                            setSelectedOption(nvalue);addSize("option4",nvalue)}}
                        onMouseEnter={()=>{setHover2("XL")}}
                        onMouseLeave={()=>{setHover2("none")}}
                        style={{appearance:"none",width:"50px",height:"50px",backgroundColor:hover2==="XL"?"rgb(239,234,234)":"white",borderRadius:"50%",border:sel==="option4"?"2px solid rgba(240, 20, 20, 0.6)":"1px solid grey"}}
                         />
                        <span style={{fontSize:"16px",fontWeight:"500",color:sel==="option4"?"rgba(240, 20, 20, 0.94)":"black",position:"relative",bottom:"19px",right:"33px"}}>XL</span>
                </label>
     
            </div>
            <div style={{display:"flex",width:"100%",gap:"2px",marginTop:"3.5%",marginBottom:"3%",borderBottom:"1px solid lightgrey",paddingBottom:"1.6%"}}>
                
                <button style={{width:"300px",position:"relative",marginRight:"15px",marginBottom:"12px",padding:"2%",color:"white",backgroundColor:hover==="bag"?"rgb(52, 175, 109,0.9)":"rgb(52, 175, 109)",textAlign:"center",borderRadius:"3px",fontWeight:"700",fontSize:"14px",border:"1px solid rgb(52, 175, 109)",borderBottom:"1px solid grey"}} onMouseEnter={()=>{setHover("bag")}} onMouseLeave={()=>{setHover("none")}} onClick={addBag}>
                ADD TO BAG
                < i className='bx  bxs-shopping-bag'  style={{...i2style,...{position:"absolute",bottom:"19px",left:"75px"}}}></i>
                </button>
              
              <div style={{width:"200px",backgroundColor:"transparent"}}>
                <button style={{paddingLeft:"9%",width:"200px",position:"relative",marginBottom:"12px",padding:"7.5% 33% ",color:"rgb(52, 175, 109)",backgroundColor:"transparent",textAlign:"center",borderRadius:"3px",fontWeight:"700",fontSize:"14px",border:hover==="wishlist"?"1px solid lightgrey":"1px solid rgb(52, 175, 109)"}} onMouseEnter={()=>{setHover("wishlist")}} onMouseLeave={()=>{setHover("none")}} onClick={()=>{ wished(product.id)}}>WISHLIST
               < i className='bx  bxs-heart' style={{...istyle,...{position:"absolute",bottom:"17px",left:"45px"}}}  ></i>  
                </button>
              </div>

            </div>

            <div>
                <p style={{fontSize:"14px",fontWeight:"700",marginBottom:"4px"}}>PRODUCT DETAILS</p>
                <p style={{fontsize:"15",marginBottom:"0px"}}>Blue T-shirt for men</p>
                <p style={{fontsize:"15",marginBottom:"0px"}}>Graphic printed</p>
                <p style={{fontsize:"15",marginBottom:"0px"}}>Regular length</p>
                <p style={{fontsize:"15",marginBottom:"0px"}}>Round neck</p>
                <p style={{fontsize:"15",marginBottom:"12px"}}>short,Regular sleeves</p>
              
            </div>
            <div>
                <p style={{fontSize:"14px",fontWeight:"700",marginBottom:"3px"}}>Size & Fit</p>
                <p style={{fontsize:"15",marginBottom:"10px"}}>Over-sized</p>            
            </div>
            <div>
                <p style={{fontSize:"16px",fontWeight:"700",marginBottom:"3px"}}>Material & Care</p>
                <p style={{fontsize:"15",marginBottom:"10px"}}>Blue T-shirt for men</p>
            </div>
                <p style={{fontSize:"16px",fontWeight:"700",marginBottom:"12px"}}>Specifications</p>
            <div style={{display:"flex",justifyContent:"space-between",width:"90%",backgroundColor:""}}>
                <div style={{width:"45%",height:""}}>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Closure</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Cotton</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Fabric</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Cotton</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Length</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Cotton</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Fit</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Cotton</p>
                </div>
                <div style={{width:"45%",height:""}}>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Fashion Trend</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Graphic Print</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Occasion</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Graphic Print</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Pattern</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Graphic Print</p>
                    <p style={{fontSize:"12px",color:"rgba(83, 73, 73, 0.72)",margin:"0px"}}>Sleeve Length</p>
                    <p style={{marginBottom:"8px",paddingBottom:"7px",borderBottom:"1px solid lightgrey"}}>Graphic Print</p>
                </div>
            </div>
            <p style={{fontSize:"14px",color:"rgb(52, 175, 109)",fontWeight:"500",borderBottom:"1px solid lightgrey",paddingBottom:"10px",marginTop:"1px"}}>See More</p>  
            <p style={{fontSize:"14px",fontWeight:"500"}}>RATINGS</p>
            <div style={{display:"flex",borderBottom:"1px solid lightgrey",paddingBottom:"25px"}}>
                <div style={{paddingRight:"10px",borderRight:"1px solid lightgrey",width:"22%"}}>
                    <span style={{fontSize:"34px",marginRight:"7px"}}> {product.rating?product.rating:"4"}</span>
                    <span>< i className='bx  bxs-star' style={{fontSize:"20px",position:"relative",bottom:"5px"}}  ></i></span>
                    <p style={{fontSize:"14px",marginBottom:"0px",paddingLeft:"3%"}}>{product.ratingCount?product.ratingCount:"101"} Verified Buyers</p>
                </div>

                <div style={{width:"38%",height:"90px"}}>
                    <img src="/images/rating.png" alt="image" width="100%" height="100%" />
                </div>
         
            </div>
            <p style={{fontSize:"14px",fontWeight:"500",padding:"2% 0px 0px 0px",marginBottom:"0px"}}>Customer Reviews</p>
            {/* ############################## */}

            {   
            product?.reviewlist?.length>0?
                product.reviewlist.map((res)=>(


                <div key={res.id} style={{paddingBottom:"3%",borderBottom:"1px solid lightgrey",marginTop:"3%",backgroundColor:""}}>
                <span>< i className='bx  bxs-pencil'  ></i></span> 
                <p style={{display:"inline-block",paddingLeft:"12px",marginBottom:"5px"}}>{res.review}</p>
                <div style={{display:"flex", justifyContent:"space-between"}}>
                    <div style={{marginLeft:"27px"}}>
                        <div style={{paddingRight:"5px",display:"inline-block",marginRight:"5px",borderRight:"1px solid lightgrey",textTransform:"capitalize"}}>{res.user}</div>
                        <span>{fdate(res.date)}</span>
                    </div>
                    <div style={{display:"flex"}}>
                        <span style={{padding:"0px 20px"}} >< i className='bx  bxs-like'  ></i> </span>
                        <span style={{padding:"0px 20px",marginRight:"15px"}}>< i className='bx  bxs-dislike'  ></i> </span>
                    </div>
                    </div>
                </div>

                )):

                ""

            }

            {/* ##################################### */}

          <div style={{paddingBottom:"3%",borderBottom:"1px solid lightgrey",marginTop:"3%"}}>
                <span>< i className='bx  bxs-pencil'  ></i></span> 
                <p style={{display:"inline-block",paddingLeft:"12px",marginBottom:"5px"}}>Superbbb Tshirt,The print and quality of fabric are great</p>
                <div style={{display:"flex", justifyContent:"space-between"}}>
                    <div style={{marginLeft:"27px"}}>
                        <div style={{paddingRight:"5px",display:"inline-block",marginRight:"5px",borderRight:"1px solid lightgrey"}}>Nandita Sharma</div>
                        <span>30 Aug 2025</span>
                    </div>
                    <div style={{display:"flex"}}>
                        <span style={{padding:"0px 20px"}} >< i className='bx  bxs-like'  ></i> </span>
                        <span style={{padding:"0px 20px",marginRight:"15px"}}>< i className='bx  bxs-dislike'  ></i> </span>
                    </div>

                </div>


            </div>

        </div>
    </div>
    
    </>
  )
}

export default Detailedproduct
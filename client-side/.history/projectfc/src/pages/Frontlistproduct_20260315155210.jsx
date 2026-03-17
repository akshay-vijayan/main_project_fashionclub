import React from 'react'
import Navvbar from './Navvbar'
import { useState,useEffect } from 'react';
import { Link,useParams } from 'react-router-dom';
import { searchProducts } from '../services/fetchApi';
import { wishedProducts } from '../services/fetchApi';
import { filteringProduct } from '../services/fetchApi';
import { toast } from 'react-toastify';


function Frontlistproduct() {
  const [checked, setChecked] = useState(false);



  const [item,setItem]=useState("")
  const [fbrand, setFBrand] = useState(false);
  const [fcolor, setFColor] = useState(false);
  const [price, setPrice] = useState([]);
  const [discount, setDiscount] = useState([]);
  
  
  
  const [chk, setChk] = useState(false);
  // const [price, setPrice] = useState(50); 
  const [hovered, setHovered] = useState(); 
  const [resHover, setResHover] = useState(); 
  const [hover,setHover]=useState()
  const [paint, setPaint] = useState(); 
  
  const [result,setResult]=useState([])

    const header={"Authorization":`Token ${localStorage.getItem("token")}`}
    const {id}=useParams()
    

    useEffect(()=>{

        searchProducts(header,id).then((res)=>{
            console.log(res.data)
            setResult(res.data)
          }).catch((error)=>{
            console.log(error.response?.data)
          })
        },[])
        
        const wished=(wpid)=>{
          
          wishedProducts(header,wpid).then((res)=>{
            console.log(res.data)
            toast.success("added to wishlist")
          }).catch((error)=>{
            console.log(error.response?.data)
          })
          
          
        }
        // console.log(item)
        
    const checkBoxHandle=(e)=>{

        const {name,checked,value}=e.target
        console.log(name,checked,value)
        if(name=="hrx" || name=="roadster" || name=="u.s polo assasin" || name=="peter england" || name=="tommy hilfiger" || name=="basics"){

          setFBrand((prev)=>(
            {...prev,[name]:checked}
          ))
        }
        else if(value=="499" || value=="500" || value=="750" || value=="1000" || value=="1500")
          {
            setPrice(value)
          }
          else if(name=="grey" || name=="red" || name=="blue" || name=="green" || name=="yellow")
          {
            setFColor((prev)=>(
            {...prev,[name]:checked}
          ))
          }
        else if(value=="20" || value=="30" || value=="50" || value=="60")
        {
          setDiscount(value)
        }
    }

    const clear=()=>{
      setFBrand(false)
      setFColor(false)
      setPrice(0)
      setDiscount(0)

    }
  




    const submition=()=>{
      const ffbrand=Object.keys(fbrand)|| []
      const brand=ffbrand.filter((res)=> fbrand[res])
      const ffcolor=Object.keys(fcolor) || []
      const color=ffcolor.filter((res)=> fcolor[res])
      // console.log(color)
      console.log(brand)

      const data={...{brand},...{color},...{discount},...{price}}
      console.log(data)
       
      setTimeout(()=>{

        filteringProduct(header,1,data).then((res)=>{
          console.log(res.data)
          setResult(res.data)
          toast.warning("code green")
        }).catch((error)=>{
          console.log(error.response?.data)
          toast.warning("code red")
        })

      },0)





    }




    const istyle={
        position:"relative",fontSize:"18px",marginTop:"3px",color:paint===true?"white":"black"  
    }

  return (
    <>
        
        <div style={{position:"sticky",top:"0px",width:"100%",zIndex:"1000"}}>
          <Navvbar/>
        </div>
        <div style={{display:"flex"}}>
          <div style={{width:"282px",backgroundColor:"",paddingLeft:"25px"}}>
            <div style={{marginTop:"19px"}}>
            <span style={{padding:"0px 3px 0px 0px",fontWeight:"400",fontSize:"14px"}}> Home /</span>
            <span style={{padding:"0px 3px",fontSize:"14px"}}>Clothing /</span>
            <span  style={{padding:"0px 1px",fontSize:"14px"}}>Men</span>
            <span  style={{padding:"0px 3px",fontSize:"14px",fontWeight:"500"}}> T-Shirt</span>
            </div>
            <p style={{marginTop:"5px",fontSize:"15px",fontWeight:"500",padding:"2% 0px 0px 0px",marginBottom:"0px",display:"inline-block",marginRight:"4px"}}>Men T-Shirts -</p><span style={{color:"rgb(152, 147, 147)"}}>41505 items</span>

            <div style={{display:"flex",justifyContent:"space-between",marginTop:"28px",borderBottom:"1px solid lightgrey"}}>
            <p style={{fontSize:"15px",fontWeight:"700"}}>FILTERS</p>
            <div style={{color:"red",fontSize:"12px",fontWeight:"500",marginTop:"2px",paddingRight:"5px"}}>CLEAR ALL</div>
            </div>
            
            {/* *************************************start of checkbox********************************************** */}
                {/* __________one______________ */}

            <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"14px",fontWeight:"500"}}>CATEGORIES</p>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="tshirtc"
                      value="1"
        
                      checked={item==="1"}
                      onChange={(e) => setItem(e.target.value)}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:chk?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="tshirtc">Tshirt</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="shirtc"
                      value="2"
        
                      checked={item==="2"}
                      onChange={(e) => setItem(e.target.value)}
                     
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="shirtc">Lounge Tshirt</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>

            </div>

            {/* _____________________________finish_____________________________________ */}

            {/* ______________________________two___________________________________________ */}
            
               <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"14px",fontWeight:"500"}}>BRAND</p>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="road"
                      name='roadster'
                      checked={!! fbrand["roadster"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="road">Roadster</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>



                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="hrbrand"
                      name='hrx'
                      checked={!! fbrand["hrx"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="hrbrand">HRX</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>


                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="us"
                      name='u.s polo assasin'       
                      checked={!! fbrand["u.s polo assasin"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="us">U.S. Polo Assn</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="peter"
                      name='peter england'       
                      checked={!! fbrand["peter england"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="peter">Peter England</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="basic"
                      name='basics'       
                      checked={!! fbrand["basics"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="basic">Basics</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="tommy"
                      name='tommy hilfiger'       
                      checked={!! fbrand["tommy hilfiger"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="tommy">Tommy Hilfiger</label><span style={{color:"rgb(152, 147, 147)",fontSize:"10px",marginLeft:"5px"}}>(1256)</span>
                </div>


            </div>

            
            {/* _________________________________finish_________________________________________ */}

            {/* ************************************price********************************************* */}
               {/* <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"14px",fontWeight:"500",marginBottom:"10px",paddingTop:"15px"}}>PRICE</p>
                <div style={{display:"flex",flexDirection:"column",marginBottom:"4px"}}>
                        <input
                          type="range"
                          id="priceRange"
                          min="250"
                          max="1500"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          style={{ width: "215px" }}
                        />
                  <label htmlFor="priceRange" style={{fontSize:"12px",fontWeight:"500"}}>Rs {price}</label>
                </div>

            </div> */}
            
              <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"14px",fontWeight:"500"}}>PRICE</p>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="499p"
                      value='499'
                      checked={price=="499"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="499p">Below 500 </label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="500p"
                      value='500'
                      checked={price=="500"}
                      onChange={checkBoxHandle} 
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="500p">500 and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="750p"
                      value='750'
                      checked={price=="750"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="750p">750 and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="1000p"
                      value='1000'
                      checked={price=="1000"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="1000p">1000 and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="1500p"
                      value='1500'
                      checked={price=="1500"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="1500p">1500 and above</label>
                </div>
            </div>



            {/* ________________________________________finish_______________________________________ */}

            {/* _________________________________third_________________________________________ */}

              <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:"1px solid lightgrey"}}>
                <p style={{fontSize:"14px",fontWeight:"500"}}>COLOR</p>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="greyc"
                      name="grey"       
                      checked={!! fcolor["grey"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"7px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <span style={{backgroundColor:"grey",fontSize:"10px",marginLeft:"5px",width:"16px",height:"16px",borderRadius:"50%",marginRight:"5px"}}></span>
                    <label style={{fontSize:"14px"}} htmlFor="greyc">Grey</label>
                </div>

                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="redc"
                      name="red"
                      checked={!! fcolor["red"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"7px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <span style={{backgroundColor:" rgba(255, 63, 63, 0.81)",fontSize:"10px",marginLeft:"5px",width:"16px",height:"16px",borderRadius:"50%",marginRight:"5px"}}></span>
                    <label style={{fontSize:"14px"}} htmlFor="redc">Red</label>
                </div>

                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="bluec"
                      name="blue"       
                      checked={!! fcolor["blue"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"7px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <span style={{backgroundColor:" rgba(79, 63, 255, 0.77)",fontSize:"10px",marginLeft:"5px",width:"16px",height:"16px",borderRadius:"50%",marginRight:"5px"}}></span>
                    <label style={{fontSize:"14px"}} htmlFor="bluec">Blue</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="greenc"
                      name="green"       
                      checked={!! fcolor["green"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"7px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <span style={{backgroundColor:" rgba(34, 213, 43, 0.83)",fontSize:"10px",marginLeft:"5px",width:"16px",height:"16px",borderRadius:"50%",marginRight:"5px"}}></span>
                    <label style={{fontSize:"14px"}} htmlFor="greenc">Green</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="checkbox"
                      id="yellowc"
                      name="yellow"       
                      checked={!! fcolor["yellow"]}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"7px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <span style={{backgroundColor:" rgba(229, 255, 63, 0.8)",fontSize:"10px",marginLeft:"5px",width:"16px",height:"16px",borderRadius:"50%",marginRight:"5px"}}></span>
                    <label style={{fontSize:"14px"}} htmlFor="yellowc">Yellow</label>
                </div>
               

            </div>

            {/* <button onClick={submittion}>button</button> */}

            {/* _________________________________finish_________________________________________ */}

            {/* *************************************fourth**************************************** */}

              <div style={{width:"100%",backgroundColor:"",borderRight:"1px solid lightgrey",paddingBottom:"10px",borderBottom:""}}>
                <p style={{fontSize:"14px",fontWeight:"500"}}>DISCOUNT</p>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="20d"
                      value="20"       
                      checked={ discount=="20"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="20d">20% and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="30d"
                      value="30"       
                      checked={discount=="30"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="30d">30% and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="50d"
                      value="50"       
                      checked={discount=="50"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="50d">50% and above</label>
                </div>
                <div style={{display:"flex",alignItems:"center",marginBottom:"4px"}}>
                    <input
                      type="radio"
                      id="60d"
                      value="60"       
                      checked={discount=="60"}
                      onChange={checkBoxHandle}
                      style={{width:"16px",height:"16px",marginRight:"12px",accentColor:checked?"rgb(255,63,108)":"white",borderRadius:"2px",border:"1px solid rgb(255,63,108)",cursor:"pointer",color:"white"}}
                    />
                    <label style={{fontSize:"14px"}} htmlFor="60d">60% and above</label>
                </div>
               <div style={{backgroundColor:"",display:"flex",marginTop:"8%",borderTop:"1px solid lightgrey"}}>
                 
                      <button style={{padding:"2% 1%",width:"45%",backgroundColor:hover==1?"rgba(228, 221, 223, 0.66)":"transparent",border:"none",borderRight:"1px solid lightgrey"}} onClick={submition} onMouseEnter={()=>{setHover(1)}} onMouseLeave={()=>{setHover(0)}}>Apply</button>

                      <button style={{padding:"2% 6% 3% 2%",width:"55%",backgroundColor:hover==2?"rgba(228, 221, 223, 0.66)":"transparent",border:"none"}} onMouseEnter={()=>{setHover(2)}} onMouseLeave={()=>{setHover(0)}} onClick={clear}>Clear</button>

                </div>
               
            </div>

        </div>




                                    {/* temporary work */}
{/* ##################################################################################################################################### */}


            {/* _____________________________________finish_____________________________________________ */}

          <div style={{width:"100%",backgroundColor:''}}>

            <div style={{width:"100%",height:"136px",padding:"0px 1.8% 0.8% 1.8%",backgroundColor:'',borderBottom:"1px solid lightgrey",display:"flex",justifyContent:"space-between",alignItems:"end",marginTop:"6.5px"}}>
              <div style={{fontSize:"14px",display:"flex",marginBottom:"5px"}}> 
                    <p style={{margin:"0px"}}>Bundles </p><span style={{marginLeft:"3px",marginRight:"20px",marginTop:"2px"}}>< i style={{fontSize:"14px"}} className='bx  bx-caret-left'  ></i>   </span>
                    <p style={{margin:"0px"}}>Country Of Origin </p><span style={{marginLeft:"3px",marginRight:"20px",marginTop:"2px"}}>< i style={{fontSize:"14px"}} className='bx  bx-caret-left'  ></i>   </span>
                    <p style={{margin:"0px"}}>Size </p><span style={{marginLeft:"3px",marginRight:"20px",marginTop:"2px"}}>< i style={{fontSize:"14px"}} className='bx  bx-caret-left'  ></i>   </span>
              </div>
             
              <div style={{fontSize:"14px",border:"1px solid lightgrey",padding:"0.4% 5% 0.4% 1%"}}>Sort by: <span style={{fontWeight:"500"}}>Recommended</span> <span style={{position:"relative",left:"55px",bottom:"-3px",zIndex:"1"}}>< i style={{fontSize:"18px"}} className='bx  bx-caret-left'  ></i> </span></div>
           
            </div>
            <div style={{backgroundColor:"",width:"100%",padding:"1.8% 1.8%",display:"flex",flexWrap:"wrap"}}>


            {   result?.length>0?
                result?.map((res)=>(
                  <div key={res.id} style={{marginBottom:"2%",marginRight:"2%",width:"220px",height:"360px",border:"",position:"relative",boxShadow:hovered===res.id? "0px 7px 20px rgba(0, 0, 0, 0.2)":"none"}} onMouseEnter={()=>{setHovered(res.id)}} onMouseLeave={()=>{setHovered("0")}}>
                    <Link  to={`/detailedproduct/${res.id}`} style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                    <div style={{width:"100%",height:"280px",border:"",backgroundColor:"rgba(252, 251, 251, 0)",overflow:'hidden'}}>
                    {
                      res.image.includes("http")?
                      <img src={res.image} alt="image" width="99%" height="99%" style={{transform:hovered==res.id?"scale(1.1)":"scale(1)",transition:"transform 0.8s ease-out"}} />
                      :
                      <img src={`http://127.0.0.1:8000/${res.image}`} alt="image" width="99%" height="99%" style={{transform:hovered==res.id?"scale(1.1)":"scale(1)",transition:"transform 0.8s ease-out"}} />
                    }
                    </div>
              </Link>       
                    <div style={{padding:"8px 10px "}}>
                      <p style={{fontSize:"14px",margin:"0px",fontWeight:"500",color:"black",textTransform:"capitalize"}}>{res.brand}</p>
                      <p style={{fontSize:"14px",margin:"0px",color:"rgb(97, 85, 85)"}}>Men Solid Cotton T-shirt</p>
                      <span style={{margin:"0px",fontWeight:"500",fontSize:"14px",color:"black"}}>Rs.{res.discount?res.price-res.price*res.discount/100:res.price}</span>
                      <span style={{color:"grey",textDecoration:"line-through",marginLeft:"7px",fontSize:"12px"}}>{res.discount?res.price:""}</span>
                      <span style={{color:"red",marginLeft:"7px",fontSize:"12px"}}>{res.discount?res.discount+"% OFF":""}</span>




                      <div style={{width:"100%",height:"118px",backgroundColor:"white",position:"absolute",left:"-0px",bottom:"0.1px",padding:"8px 10px ",opacity:resHover===res.id?"1":"0"}} onMouseEnter={()=>{setResHover(res.id)}} onMouseLeave={()=>{setResHover("0")}} >                       
                            <button style={{border:"1px solid grey",padding:"4px 2px",display:"flex",justifyContent:"center",marginTop:"11px",backgroundColor:paint===true?"rgba(13, 13, 13, 0.75)":"transparent",width:"100%"}} onMouseEnter={()=>{setPaint(true)}} onMouseLeave={()=>{setPaint(false)}} onClick={()=>{wished(res.id)}}>
                              < i style={istyle} className='bx  bx-heart'></i> 
                              <span style={{fontSize:"13px",fontWeight:"500",marginTop:"1px",paddingLeft:"5px",color:paint===true?"white":"black"}}>WISHLIST</span>
                            </button>              
                              <p style={{fontSize:"14px",margin:"17px 0px 1px 0px",color:"rgb(97, 85, 85)"}}>Men Solid Cotton T-shirt</p>
                              <span style={{margin:"0px",fontWeight:"500",fontSize:"14px",color:"black"}}>Rs.{res.discount?res.price-res.price*res.discount/100:res.price}</span>
                              <span style={{color:"grey",textDecoration:"line-through",marginLeft:"7px",fontSize:"12px"}}>{res.discount?res.price:""}</span>
                              <span style={{color:"red",marginLeft:"7px",fontSize:"12px"}}>{res.discount?res.discount+"% OFF":""}</span>

                      </div>
                    </div>
                  </div>                  
                ))
                :
                <h3>No Data</h3>

            }
            </div>

          </div>

        </div>








        </>
  )
}

export default Frontlistproduct
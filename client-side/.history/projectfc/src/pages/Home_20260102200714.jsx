import React from 'react'
import Navvbar from './Navvbar'
import { Link,useNavigate } from 'react-router-dom'
import { useState,useContext } from 'react'
import { loggedUserContext } from '../contextApi/UserContext' 



function Home() {
  const [hover,setHover]=useState(true)

  const  id= Number(localStorage.getItem("user_id"))
  const  username= localStorage.getItem("username")
  console.log(`user_id:${id}`,`username:${username}`)
 
  const {loggeduser}=useContext(loggedUserContext)  
  return (
    <>
    <div style={{height:"75px"}} >
      <Navvbar />
    </div>
      <div style={{backgroundColor:"rgb(239,234,234,0.7)",paddingTop:"3%",paddingLeft:"15%"}}>


        <div   style={{backgroundColor:"lightblue",display:"flex",alignItems:"start",marginBottom:"2%",fontSize:"15px"}}>

            <div style={{backgroundColor:"lightyellow",color:"grey"}}>
              <p style={{fontSize:"12px",fontWeight:"700",color:"black"}}>ONLINE SHOPPING</p>
              <p style={{margin:"2px 0px"}}>Men</p>
              <p style={{margin:"2px 0px"}}>Women</p>
              <p style={{margin:"2px 0px"}}>Kids</p>
              <p style={{margin:"2px 0px"}}>Home</p>
              <p style={{margin:"2px 0px"}}>Beauty</p>
              <p style={{margin:"2px 0px"}}>Gen-z</p>
              <p style={{fontSize:"12px",fontWeight:"700",marginTop:"13%",color:"black"}}>USEFUL LINKS</p>
              <p style={{margin:"2px 0px"}}>Blog</p>
              <p style={{margin:"2px 0px"}}>Career</p>
              <p style={{margin:"2px 0px"}}>Site Map</p>
              <p style={{margin:"2px 0px"}}>Corporation Information</p>
              <p style={{margin:"2px 0px"}}>Cleartrip</p>
            

            </div>



            <div style={{backgroundColor:"lightyellow",marginLeft:"3%",color:"grey"}}>
              <p style={{fontSize:"12px",fontWeight:"700",color:"black"}}>CUSTOMER POLICIES</p>
              <p style={{margin:"2px 0px"}}>Contact Us</p>
              <p style={{margin:"2px 0px"}}>FAQ</p>
              <p style={{margin:"2px 0px"}}>T&C</p>
              <p style={{margin:"2px 0px"}}>Terms Of Use</p>
              <p style={{margin:"2px 0px"}}>Track Orders</p>
              <p style={{margin:"2px 0px"}}>Shipping</p>
              <p style={{margin:"2px 0px"}}>Cancellation</p>
               <p style={{margin:"2px 0px"}}>Returns</p>
              <p style={{margin:"2px 0px"}}>Privacy Policy</p>











            </div>



            <div style={{backgroundColor:"lightyellow",marginLeft:"3%"}}>
              <p style={{fontSize:"12px",fontWeight:"700",marginBottom:"8%"}}>EXPERIENCE APP ON MOBILE</p>

              <div style={{display:"flex",marginBottom:"8%"}}>
                 <div style={{backgroundColor:"red",width:"140px",height:"40px",borderRadius:"50%"}}>
                  <img src="/images/download1.png" alt="no image" width="100%" height="100%" />
                </div>
              <div style={{backgroundColor:"red",width:"48%",height:"40px",marginLeft:"5%",borderRadius:"50px"}}>
                  <img src="/images/download2.png" alt="no image" width="100%" height="100%" />
              </div>
              </div>
              <p style={{fontSize:"12px",fontWeight:"700",marginBottom:"8%"}}>KEEP IN TOUCH</p>

              <div style={{display:"flex",width:"150px",justifyContent:"space-between",backgroundColor:""}}>
                <span style={{fontSize:"26px"}}><i className="fa-brands fa-square-facebook" /></span>
                <span style={{fontSize:"26px"}}><i className="fa-brands fa-square-x-twitter" /></span>
                <span style={{fontSize:"26px"}}><i className="fa-brands fa-youtube" /></span>
                <span style={{fontSize:"26px"}}><i className="fa-brands fa-square-instagram" /></span>



              </div>
               
            </div>



          <div style={{backgroundColor:"lightyellow",marginLeft:"3%",color:"grey"}}>
          <div style={{display:"flex",width:"60%",backgroundColor:""}}>
            <span style={{width:"65px", height:"55px",marginRight:"5%",color:"#a19d9db4",fontSize:"35px"}}>
              <i className="fa-sharp-duotone fa-solid fa-certificate" />
            </span>
            <p style={{marginTop:"3px",fontSize:"16px"}}><span style={{color:"black",fontWeight:"500",fontSize:"14px"}}>100% ORIGINAL</span> guarantee for all products at fashionclub.</p>
          </div>
          <div style={{display:"flex",width:"60%",backgroundColor:""}}>
            <span style={{width:"50px", height:"55px",marginRight:"2%",color:"grey",fontSize:"45px"}}>
              <i className='bx  bx-reply' style={{color:'#a19d9db4'}}></i> 
            </span>
            <p style={{marginTop:"7px",fontSize:"16px"}}><span style={{color:"black",fontWeight:"500",fontSize:"15px"}}>Return within the 14 days</span> of receiving the order</p>
          </div>

          </div>

        </div>


        <div style={{backgroundColor:"lightcyan",borderTop:"1px solid #a19d9db4",borderBottom:"1px solid #a19d9db4",width:"83%"}}>

          <p style={{backgroundColor:"#a19d9db4",fontSize:"12px",fontWeight:"700",marginBottom:"0.2%",position:"relative",top:"-13px",display:"inline-block"}}>POPULAR SEARCHES</p>
          <div style={{backgroundColor:"",display:"flex",fontSize:"15px",flexWrap:"wrap",color:"grey",marginBottom:"2.5%"}}>
            <div style={{paddingLeft:"0px",paddingRight:"1%",paddingTop:"0px",paddingBottom:"0px",borderRight:"1px solid #a19d9db4",marginBottom:"6px"}}>MakeUp</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Dress For Womens</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>T-shirt</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Sandals</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Headphone</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Babydolls</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Blazers For Men</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Handbags</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Bags</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Sport Shoes</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Reebok Shoes</div>
            <div style={{marginBottom:"6px",paddingLeft:"0px",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Boxers</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Puma Shoes</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Wallet</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Tops</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Earnings</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Smart Watches</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Kurtis</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Nike</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Titan Watches</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Designer Blouse</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Gowns</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Rings</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Cricket Shoes</div>
            <div style={{marginBottom:"6px",paddingLeft:"0%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Lipsticks</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Photo Frames</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Bikini</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Saree</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Watches</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Dress</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Lehenga</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Nike shoes</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Googles</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Bras</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Chinos</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Woodland Shoes</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Addidas Shoes</div>
            <div style={{paddingLeft:"0%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Designer Saree</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Louise philip</div>







          </div>


          <div style={{color:"grey",display:"flex",justifyContent:"space-between"}}>
            <p>in case of any concern,<span style={{color:"blue",fontWeight:"500"}}>Contact Us</span></p>
            <p>2026www.fashionclub.com.All Rights Reserved</p>
            <p>A Fashionclub company</p>
          </div>

        </div>





      </div>
    <div style={{display:"flex",justifyContent:"space-evenly",alignItems:"center",width:"100%",height:"80vh",backgroundColor:"lightsalmon"}}>

    

    <Link to="/frontlistproduct/50" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"150px",padding:"5%",color:hover?"rgb(20,205,168)":"white",backgroundColor:hover?"white":"rgb(20,205,168)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(20,205,168)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>
                        <h1>50% offer</h1>
                      </div>
                      </Link> 

    <Link to="/frontlistproduct/45" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"150px",padding:"5%",color:hover?"rgb(20,205,168)":"white",backgroundColor:hover?"white":"rgb(20,205,168)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(20,205,168)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>
                        <h1>45% offer</h1>
                      </div>
                      </Link> 

    <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"150px",padding:"5%",color:hover?"rgb(20,205,168)":"white",backgroundColor:hover?"white":"rgb(20,205,168)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(20,205,168)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>
                        <h1>polo</h1>
                      </div>
                      </Link> 
    <Link to="/frontlistproduct/roadster" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
                      <div style={{width:"170px",padding:"5%",color:hover?"rgb(20,205,168)":"white",backgroundColor:hover?"white":"rgb(20,205,168)",textAlign:"center",borderRadius:"3px",fontWeight:"500",border:"1px solid rgb(20,205,168)"}} onMouseEnter={()=>{setHover(true)}} onMouseLeave={()=>{setHover(false)}}>
                        <h1>Roadster</h1>
                      </div>
                      </Link> 
    

    </div>
    
    
    </>
  )
}

export default Home
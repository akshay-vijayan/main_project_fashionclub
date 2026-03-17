import React from 'react'
import Navvbar from './Navvbar'
import { Link,useNavigate } from 'react-router-dom'
import { useState,useContext } from 'react'
import { loggedUserContext } from '../contextApi/UserContext' 

import Carousel from 'react-bootstrap/Carousel';
// import {ExampleCarouselImage} from 'components/ExampleCarouselImage';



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




    <div style={{backgroundColor:"lightblue",height:"370px",marginTop:"5%"}}>
      <Carousel>
      <Carousel.Item interval={5000} slide={true}>

      <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 

        {/* <ExampleCarouselImage text="First slide" /> */}
        <div style={{height:"370px"}}>
          <img src="/images/carouse.png" alt="no image"  width="100%" height="100%"/>
        </div>
        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
        </Link>
      </Carousel.Item>
      <Carousel.Item interval={5000}>
      <Link to="/frontlistproduct/roadster" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 

        {/* <ExampleCarouselImage text="Second slide" /> */}
        <div style={{height:"370px"}}>
          <img src="/images/carousel3.png" alt="no image"  width="100%" height="100%"/>
        </div>
        <Carousel.Caption>
          {/* <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </Carousel.Caption>
        </Link>
      </Carousel.Item>
      <Carousel.Item interval={5000}>
      <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 

        {/* {/* <ExampleCarouselImage text="Third slide" /> */}
        <div style={{height:"370px"}}>
          <img src="/images/car.png" alt="no image"  width="100%" height="100%"/>
        </div> 
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p> */}
        </Carousel.Caption>
         </Link>
      </Carousel.Item>
    </Carousel>
    </div>



    <p style={{fontFamily:"Poppins",fontWeight:"500",fontSize:"26px",marginTop:"5%",marginLeft:"1.7%",color:"rgba(19, 20, 20, 0.76)"}}>MEDAL WORTHY BRANDS TO BAG</p>

       <div style={{backgroundColor:"lightblue",height:"320px",marginTop:"4%"}}>
         <Carousel>
      <Carousel.Item interval={5000} slide={true}>
        {/* <ExampleCarouselImage text="First slide" /> */}
        <div style={{display:"flex"}}>

        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic1.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic3.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic2.png"alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic4.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic5.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic6.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        </div>
        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={5000}>
        {/* <ExampleCarouselImage text="Second slide" /> */}
        <div style={{display:"flex"}}>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic7.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic8.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic9.png"alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic10.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic11.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}>
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic12.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        </div>

        <Carousel.Caption>
          {/* <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
   
    </Carousel>

    </div>


       <p style={{fontFamily:"Poppins",fontWeight:"500",fontSize:"26px",marginTop:"5%",marginLeft:"1.7%",color:"rgba(19, 20, 20, 0.76)"}}>GRAND GLOBAL BRANDS</p>



       <div style={{backgroundColor:"lightblue",height:"320px",marginTop:"4%"}}>
        <Carousel>
      <Carousel.Item interval={5000} slide={true}>
        {/* <ExampleCarouselImage text="First slide" /> */}
               <div style={{display:"flex"}}>

        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic1.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic3.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic2.png"alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic4.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic5.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic6.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        </div>

        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={5000}>
        {/* <ExampleCarouselImage text="Second slide" /> */}
                <div style={{display:"flex"}}>

        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic1.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic3.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic2.png"alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic4.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic5.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        <Link to="/frontlistproduct/polo" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
        <div style={{height:"320px",backgroundColor:"lightcoral",width:"255px"}}>
          <img src="/images/pic6.png" alt="no image"  width="100%" height="100%"/>
        </div>
        </Link>
        </div>

        <Carousel.Caption>
          {/* <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
   
    </Carousel>

    </div>

 <p style={{fontFamily:"Poppins",fontWeight:"500",fontSize:"26px",marginTop:"5%",marginLeft:"1.7%",color:"rgba(19, 20, 20, 0.76)"}}>SHOP BY CATEGORY</p>

 <div style={{marginTop:"4%",backgroundColor:"",display:"flex",flexWrap:"wrap",gap:"2.5%",padding:"0px 3.5%"}}>
 <Link to="/frontlistproduct/45" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat2.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/frontlistproduct/50" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat10.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat11.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat1.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat3.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
  <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat15.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px",marginBottom:"2.5%"}}>
    <img src="/images/cat13.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat12.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/downgrid1.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat5.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat9.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
   <Link to="/home" style={{textDecoration:"none"   <Link to="/home" style={{textDecoration:"none",margin:"0px 0px px 0px",padding:"0px"}}> 
,padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/downgrid1.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
 </div>


 <div style={{display:"flex",justifyContent:"center",gap:"2.5%"}}>

   <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat6.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>

   <Link to="/home" style={{textDecoration:"none",margin:"0px 0px 0px 0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat7.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>

  <Link to="/home" style={{textDecoration:"none",margin:"0px",padding:"0px"}}> 
  <div style={{width:"205px",height:"290px"}}>
    <img src="/images/cat8.png" alt="no image" width="100%" height="100%" />
  </div>
  </Link>
 </div>
 

      <div style={{backgroundColor:"rgb(239,234,234,0.7)",paddingTop:"3%",paddingLeft:"15%",marginTop:"3.5%"}}>
        <div   style={{backgroundColor:"",display:"flex",alignItems:"start",marginBottom:"2%",fontSize:"15px"}}>
            <div style={{backgroundColor:"",color:"grey"}}>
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

            <div style={{backgroundColor:"",marginLeft:"3%",color:"grey"}}>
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

            <div style={{backgroundColor:"",marginLeft:"3%"}}>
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

          <div style={{backgroundColor:"",marginLeft:"3%",color:"grey"}}>
          <div style={{display:"flex",width:"60%",backgroundColor:""}}>
            <span style={{width:"65px", height:"55px",marginRight:"5%",color:"#a19d9d70",fontSize:"35px"}}>
              <i className="fa-sharp-duotone fa-solid fa-certificate" />
            </span>
            <p style={{marginTop:"3px",fontSize:"16px"}}><span style={{color:"black",fontWeight:"500",fontSize:"14px"}}>100% ORIGINAL</span> guarantee for all products at fashionclub.</p>
          </div>
          <div style={{display:"flex",width:"60%",backgroundColor:""}}>
            <span style={{width:"50px", height:"55px",marginRight:"2%",color:"grey",fontSize:"45px"}}>
              <i className='bx  bx-reply' style={{color:'#a19d9d7c'}}></i> 
            </span>
            <p style={{marginTop:"7px",fontSize:"16px"}}><span style={{color:"black",fontWeight:"500",fontSize:"15px"}}>Return within the 14 days</span> of receiving the order</p>
          </div>

          </div>

        </div>


        <div style={{backgroundColor:"",borderTop:"1px solid #a19d9db4",borderBottom:"1px solid #a19d9db4",width:"83%"}}>

          <p style={{backgroundColor:"rgb(239,234,234,0.7)",fontSize:"12px",fontWeight:"700",marginBottom:"0.2%",position:"relative",top:"-13px",display:"inline-block"}}>POPULAR SEARCHES</p>
          <div style={{backgroundColor:"",display:"flex",fontSize:"14px",flexWrap:"wrap",color:"grey",marginBottom:"2.5%"}}>
            <div style={{padding:"0px 1% 0px 0px",borderRight:"1px solid #a19d9db4",marginBottom:"6px"}}>MakeUp</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Dress For Womens</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>T-shirt</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Sandals</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Headphone</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Babydolls</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Blazers For Men</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Handbags</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Bags</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Sport Shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Reebok Shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Boxers</div>
            <div style={{padding:"0px 1% 0px 0px",borderRight:"1px solid #a19d9db4",marginBottom:"6px"}}>Puma Shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Wallet</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Tops</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Earnings</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Smart Watches</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Kurtis</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Nike</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Titan Watches</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Designer Blouse</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Gowns</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Rings</div>
            <div style={{paddingLeft:"1%",paddingRight:"1%",borderRight:"1px solid #a19d9db4"}}>Cricket Shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Designer Saree</div>
            <div style={{padding:"0px 1% 0px 0px",borderRight:"1px solid #a19d9db4",marginBottom:"6px"}}>Photo Frames</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Bikini</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Saree</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Watches</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Dress</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Lehenga</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Nike shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Googles</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Bras</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Chinos</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Woodland Shoes</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Lipsticks</div>
            <div style={{padding:"0px 1%",borderRight:"1px solid #a19d9db4"}}>Addidas Shoes</div>
            <div style={{padding:"0px 1% 0px 0px",borderRight:"1px solid #a19d9db4"}}>Louise philip</div>

          </div>

          <div style={{color:"grey",display:"flex",justifyContent:"space-between"}}>
            <p>in case of any concern,<span style={{color:"blue",fontWeight:"500"}}> Contact Us</span></p>
            <p>2026www.fashionclub.com.All Rights Reserved</p>
            <p>A Fashionclub company</p>
          </div>

        </div>

      </div>
            <div style={{display:"flex",justifyContent:"space-evenly",alignItems:"center",width:"100%",height:"80vh",backgroundColor:""}}>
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
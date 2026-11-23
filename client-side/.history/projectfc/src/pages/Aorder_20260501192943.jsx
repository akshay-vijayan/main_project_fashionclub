import React from 'react'
import styles4 from "./Aorder.module.css"
import { Link,useNavigate } from 'react-router-dom'
import { getProfileCount,getProductsCount,getProfileslist,orderList,packageDelivery,getOrderCount} from '../services/fetchApi'
import { useEffect,useState,useContext } from 'react'
import { toast } from 'react-toastify'
import { orderContext } from '../contextApi/UserContext'

function Aorder() {

  const nav=useNavigate()
  const {setOrderConState}=useContext(orderContext)
  const {orderConState}=useContext(orderContext)

  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  const [productcount,setProductCount]=useState()
  const [userprofilecount,setUPCount]=useState()
  const [cOrderCount,setCOrderCount]=useState()
  const [orders,setOrders]=useState()
  useEffect(()=>{
    getProfileslist(header).then((res)=>{
      setProfiles(res.data)
      
    }).catch((error)=>{
      console.log(error.response?.data)
    })



    getProductsCount(header).then((res)=>{
      setProductCount(res.data)
          }).catch((error)=>{
        console.log(error.response?.data)
      })

      getProfileCount(header).then((res)=>{
        setUPCount(res.data)
      }).catch((error)=>{
        console.log(error.response?.data)
      })

      getOrderCount(header).then((res)=>{
        setCOrderCount(res.data)
      }).catch((error)=>{
        console.log(error.response?.data)
      })





      orderList(header).then((res)=>{
        console.log(res.data)
        setOrders(res.data)

      })
    
    },[orderConState])


    const delivery=(id)=>{
        // console.log(typeof(id))
        packageDelivery(header,id).then((res)=>{
            console.log(res.data)
            // setDStatus(res.data)
            setOrderConState(res)

            toast.success("Package Delivered")
            
            
          }).catch((error)=>{
          toast.warning("Package Delivered")
            console.log(error.response?.data)
        })


    }


     const logOut=()=>{
           localStorage.removeItem("token")
            toast.success("You are logged out")
            nav("/")
            }











console.log(orders)

  return (
    <>     <div className={styles4["admin-container"]}>
        <div className={styles4["bg-wrapper"]}>
              <div className={styles4.container1}>
                <nav className={styles4["admin-nav"]}>
                  <ul className={styles4.ulme}>
                    <li><a href="#" className={`${styles4.logo} ${styles4.admin}`}>
                      <img src="/images/logo.jpg"/>
                      <span className={styles4["nav-item"]}>Admin</span>
                      </a></li>
                    <li><a href="#" >
                    <i className={`fad bx bxs-data ${styles4.fad}`}></i>
                      <span className={`${styles4["nav-item"]} ${styles4.navv}`}>DATABASE</span>
                    </a></li>
                    <Link style={{margin:"0px",padding:"10px"}} to="/admin"><li><div>                 
                     <i className={`fas bx bxs-shopping-bag ${styles4.fas}`}></i>
                      <span className={styles4["nav-item"]}>Products</span>
                    </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}} to="/Acustomers"><li><div>
                      <i className={`fas fas bx bx-user ${styles4.fas}`}></i>
                      <span className={styles4["nav-item"]}>Customers</span>
                  </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}}> <li><div> 
                      <i className={`fas bx bxs-envelope ${styles4.fas}`}></i>
                      <span className={styles4["nav-item"]}>Orders</span>
                   </div></li></Link>
                    <li><a href="#">
          
                      <i className={`bx bxs-cog ${styles4.fas}`}></i>
                      <span className={styles4["nav-item"]}>Setting</span>
                    </a></li>
            
                  <li>
                    <div className={styles4.logout} onClick={logOut}>
                                       <button type='button' style={{width:"240px",backgroundColor:"transparent",textAlign:"left",color:" rgb(85, 83, 83)",paddingLeft:"4%",paddingBottom:"4%"}}>
                                       <i className={`fas bx bxs-log-out ${styles4.fas}`}></i>
                                       <span className={styles4["nav-item"]}>Log out</span>
                                       </button>
                      </div>
                    </li>

                  </ul>
                </nav>
            
            
                <section className={styles4.main}>
                  <div className={styles4["main-top"]}>
                    <h1>Detail Information</h1>
                    <i className={`fi bx bxs-info-circle ${styles4.fi}`}></i>
                  </div>
                  <div className={styles4.users}>
                    <div className={styles4.card}>                    
                      <h4>Customer</h4>
                      <p>count</p>
                     <h4 className={styles4.count}>{userprofilecount}</h4>             
                    </div>
                    <div className={styles4.card}>                  
                      <h4>Products</h4>
                      <p>count</p>
                     <h4 className={styles4.count}>{productcount}</h4>                                   
                    </div>
                    <div className={styles4.card}>
  
                      <h4>Orders</h4>
                      <p>count</p>
                     <h4 className={styles4.count}>{cOrderCount}</h4>                                   
                    </div>
                   
                  </div>
            
                  <section className={styles4.attendance}>
                    <div className={styles4["attendance-list"]}>
                     
                      <h1>Customers List</h1>
                      <table className={styles4["table1"]}>
                        <thead>
                          <tr>
                            <th style={{}}>Order ID</th>
                            <th>Order Date</th>

                            <th>User</th>
                            <th>Address</th>
                         
                            <th>Items</th>                                               
                            <th>Payment</th>
                            <th>Total Amount</th>                          
                            <th>Status</th>
                            <th style={{}}>Operations</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>

                            {
                                orders?.length>0?
                                orders.map((res)=>(
                                    <tr key={res.id}>
                                    <td>{res.id}</td>
                                    <td>{res.date}</td>
                                    <td>{res.user.profilename}</td>
                                    <td style={{fontSize:"15px"}}><p>{res.useraddress.hname},{res.useraddress.lmark}</p>P.O {res.useraddress.post},<p>{res.useraddress.region},
                                    {res.useraddress.district}</p> <p>{res.useraddress.state}-{res.useraddress.pin}</p></td>
                                    <td>
                                        {
                                            res?.items?.length>0?
                                            res?.items?.map((itm)=>(
                                                <div key={itm.id} style={{display:"flex",marginBottom:"3px"}} >
                                                    <div style={{ width:"50px",height:"60px",marginRight:"-2%",}}>
                                                      
                                                       <img src={itm?.bproduct?.image?itm.bproduct.image:null} alt="" width="100%" height="100%" />                 
                                                        </div> 
                                                        <div style={{backgroundColor:"",height:"40px",textAlign:"center",width:"75%"}}>
                                                                <p style={{marginBottom:"0px",padding:"0px"}}>{itm.bproduct.brand} {itm.bproduct.productname}</p>
                                                                
                                                                <p style={{fontSize:"12px",marginBottom:"0px",padding:"0px"}}>Count:{itm.count}</p>


                                                        </div>

                                            
                                                </div>

                                            )):
                                            "No Items"
                                        }
                                    </td>
                                    <td>{res.payment_method}</td>
                                    <td>{res.total_amount}</td>
                                    <td style={{color:res.status==="Delivered"?"red":""}}>{res.status}</td>
                                    <td style={{}}><button style={{}} onClick={()=>{delivery(res.id)}}>Delivered</button></td>
                                    </tr>


                                )):
                                <tr><td>data</td></tr>

                            }
                                
                        </tbody>
                      </table>
                    </div>
                  </section>
                </section>
              </div>
            
           
              
              </div>
              </div>
      </>
  )
}

export default Aorder
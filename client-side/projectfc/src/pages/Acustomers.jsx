import React from 'react'
import styles3 from "./Acustomers.module.css"
import Aviewcustomer from './Aviewcustomer'
import { Link,useNavigate } from 'react-router-dom'
import { getProfileCount,getProductsCount,getProfileslist,getOrderCount } from '../services/fetchApi'
import { useEffect,useState,useContext} from 'react'
import { toast } from 'react-toastify'
import { customerContext } from '../contextApi/UserContext'

function Acustomers() {

  const nav=useNavigate()
  const {customerConState}=useContext(customerContext)

  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  // console.log(tok)
  const [profiles,setProfiles]=useState([])
  const [productcount,setProductCount]=useState()
  const [userprofilecount,setUPCount]=useState()
  const [cOrderCount,setCOrderCount]=useState()
// console.log(userprofilecount,productcount)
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


    },[customerConState])
    console.log(profiles)


     const logOut=()=>{
               localStorage.removeItem("token")
                toast.success("You are logged out")
                nav("/")
                }


  return (
    <>     <div className={styles3["admin-container"]}>
        <div className={styles3["bg-wrapper"]}>
              <div className={styles3.container1}>
                <nav className={styles3["admin-nav"]}>
                  <ul className={styles3.ulme}>
                    <li><a href="#" className={`${styles3.logo} ${styles3.admin}`}>
                      <img src="/images/logo.jpg"/>
                      <span className={styles3["nav-item"]}>Admin</span>
                      </a></li>
                    <li><a href="#" >
                    <i className={`fad bx bxs-data ${styles3.fad}`}></i>
                      <span className={`${styles3["nav-item"]} ${styles3.navv}`}>DATABASE</span>
                    </a></li>
                    <Link style={{margin:"0px",padding:"10px"}} to="/admin"><li><div>                 
                     <i className={`fas bx bxs-shopping-bag ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Product</span>
                    </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}} to="/Acustomers"><li><div>
                      <i className={`fas fas bx bx-user ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Customers</span>
                  </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}} to="/aorder"> <li><div> 
                      <i className={`fas bx bxs-envelope ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Orders</span>
                   </div></li></Link>
                    <li><a href="#">
          
                      <i className={`bx bxs-cog ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Setting</span>
                    </a></li>
            
                    <li>
                      <div className={styles3.logout} onClick={logOut}>
                                                           <button type='button' style={{width:"240px",backgroundColor:"transparent",textAlign:"left",color:" rgb(85, 83, 83)",paddingLeft:"4%",paddingBottom:"4%"}}>
                                                           <i className={`fas bx bxs-log-out ${styles3.fas}`}></i>
                                                           <span className={styles3["nav-item"]}>Log out</span>
                                                           </button>
                      </div>
                    </li>
                  </ul>
                </nav>
            
            
                <section className={styles3.main}>
                  <div className={styles3["main-top"]}>
                    <h1>Detail Information</h1>
                    <i className={`fi bx bxs-info-circle ${styles3.fi}`}></i>
                  </div>
                  <div className={styles3.users}>
                    <div className={styles3.card}>                    
                      <h4>Customer</h4>
                      <p>count</p>
                     <h4 className={styles3.count}>{userprofilecount}</h4>             
                    </div>
                    <div className={styles3.card}>                  
                      <h4>Products</h4>
                      <p>count</p>
                     <h4 className={styles3.count}>{productcount}</h4>                                   
                    </div>
                    <div className={styles3.card}>
  
                      <h4>Orders</h4>
                      <p>count</p>
                     <h4 className={styles3.count}>{cOrderCount}</h4>                                   
                    </div>
                   
                  </div>
            
                  <section className={styles3.attendance}>
                    <div className={styles3["attendance-list"]}>
                     
                      <h1>Customers List</h1>
                      <table className={styles3["table1"]}>
                        <thead>
                          <tr>
                            <th>NO</th>
                            <th>User ID</th>
                            <th>Name</th>
                         
                            <th>Gender</th>                                               
                            <th>Dob</th>
                            <th>Email</th>                          
                            <th>Phone</th>
                            <th>Total Order</th>
                            <th>Operations</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                            {
                            profiles.length>0?
                                profiles.map((res)=>(
                                <tr key={res.id}>
                                <td>{res.id}</td>
                                <td>{res.user}</td>
                                <td>{res.profilename}</td>
                              
                                <td>{res.gender}</td>
                                <td>{res.dob}</td>
                                <td>{res.email}</td>
                                <td>{res.phone}</td>                   
                                <td>{res.cOrderCount}</td>                   
                                <td><Aviewcustomer uid={res.user}/></td>
                                </tr>
                                ))
                            :
                            <tr>
                              <td>
                              <h6>No data</h6>
                              </td>
                          
                            </tr>
                          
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

export default Acustomers

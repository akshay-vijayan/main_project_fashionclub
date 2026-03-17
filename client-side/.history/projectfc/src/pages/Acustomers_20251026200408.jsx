import React from 'react'
import styles3 from "./Acustomers.module.css"
import Aviewcustomer from './Aviewcustomer'
import { Link } from 'react-router-dom'
import { getProfileCount,getProductsCount,getProfileslist } from '../services/fetchApi'
import { useEffect,useState } from 'react'

function Acustomers() {
  const tok=localStorage.getItem("token")

  const header={"Authorization":`Token ${localStorage.getItem("token")}`}
  console.log(tok)
  const [profiles,setProfiles]=useState([])
  const [productcount,setProductCount]=useState()
  const [userprofilecount,setUPCount]=useState()
console.log(userprofilecount,productcount)
  useEffect(()=>{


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

      getProfileslist(header).then((res)=>{
        setProfiles(res.data)
        
      }).catch((error)=>{
        console.log(error.response?.data)
      })
      
      
      
      
    },[])
    console.log(profiles)






  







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
                      <span className={styles3["nav-item"]}>Products</span>
                    </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}} to="/Acustomers"><li><div>
                      <i className={`fas fas bx bx-user ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Customers</span>
                  </div> </li></Link> 
                   <Link style={{margin:"0px",padding:"10px"}}> <li><div> 
                      <i className={`fas bx bxs-envelope ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Orders</span>
                   </div></li></Link>
                    <li><a href="#">
          
                      <i className={`bx bxs-cog ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Setting</span>
                    </a></li>
            
                    <li><a href="#" className={styles3.logout}>
                      <i className={`fas bx bxs-log-out ${styles3.fas}`}></i>
                      <span className={styles3["nav-item"]}>Log out</span>
                    </a></li>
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
                     <h4 className={styles3.count}>Count</h4>                                   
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
                            <th>Age</th>
                            <th>Gender</th>                                               
                            <th>Dob</th>
                            <th>Email</th>                          
                            <th>Phone</th>
                            <th>Total Order</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                            {
                            profiles.length<0?
                             <tr key={profiles.id}>
                            <td>01</td>
                            <td>Sam David</td>
                            <td>Design</td>
                            <td>03-24-22</td>
                            <td>8:00AM</td>
                            <td>3:00PM</td>
                            <td>01</td>
                            <td>Sam David</td>                   
                            <td><Aviewcustomer/></td>
                          </tr>
                          :
                          <h6>No data</h6>
                          }
                         
                          <tr>
                            <td>02</td>
                            <td>Balbina Kherr</td>
                            <td>Coding</td>
                            <td>03-24-22</td>
                            <td>9:00AM</td>
                            <td>4:00PM</td>
                            <td><button>View</button></td>
                          </tr>
                          <tr>
                            <td>03</td>
                            <td>Badan John</td>
                            <td>testing</td>
                            <td>03-24-22</td>
                            <td>8:00AM</td>
                            <td>3:00PM</td>
                            <td><button>View</button></td>
                          </tr>
                          <tr>
                            <td>04</td>
                            <td>Sara David</td>
                            <td>Design</td>
                            <td>03-24-22</td>
                            <td>8:00AM</td>
                            <td>3:00PM</td>
                            <td><button>View</button></td>
                          </tr>
                            <tr >
                            <td>05</td>
                            <td>Salina</td>
                            <td>Coding</td>
                            <td>03-24-22</td>
                            <td>9:00AM</td>
                            <td>4:00PM</td>
                            <td><button>View</button></td>
                          </tr>
                          <tr >
                            <td>06</td>
                            <td>Tara Smith</td>
                            <td>Testing</td>
                            <td>03-24-22</td>
                            <td>9:00AM</td>
                            <td>4:00PM</td>
                            <td><button>View</button></td>
                          </tr> 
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
import React from 'react'
import styles2 from "./Admin.module.css"
import Addproducts from './Addproducts'
import Viewproduct from './Viewproduct'
import Aupdateproduct from './Aupdateproduct'
import AadditionalImg from './AadditionalImg'
import { Link } from 'react-router-dom'
import Asimiliarproducts from './Asimiliarproducts'
import { getProduct,getProductsCount,getProfileCount,getOrderCount,deleteproduct } from '../services/fetchApi'
import { useEffect,useState,useContext } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { productContext } from '../contextApi/UserContext'

function Admin() {
  const nav=useNavigate()
  const header={"Authorization":`Token ${localStorage.getItem("token")}`}

  const {setProductConState}=useContext(productContext)
  const {ProductConState}=useContext(productContext)

    const [gproduct,setGProduct]=useState([])
    const [productcount,setProductCount]=useState()
    const [profilecount,setProfileCount]=useState()
    const [cOrderCount,setCOrderCount]=useState()
    // console.log(gproduct)
        useEffect(()=>{
          getProduct(header).then((res)=>{
            // console.log(res.data)
            setGProduct(res.data)
          }).catch((error)=>{
            console.log(error.response?.data)
          })

          getProductsCount(header).then((res)=>{
            // console.log(res.data)
            setProductCount(res.data)
          }).catch((error)=>{
            console.log(error.response?.data)
          })

          getProfileCount(header).then((res)=>{
            // console.log(res.data)
            setProfileCount(res.data)
          }).catch((error)=>{
            console.log(error.response?.data)
          })

          getOrderCount(header).then((res)=>{
            // console.log(res.data)
            setCOrderCount(res.data)
          }).catch((error)=>{
            console.log(error.response?.data)
          })

        },[setProductConState])


        const deleting=(pid)=>{

          deleteproduct(header,pid).then((res)=>{
                console.log(res.data)
                setProductConState(res)
                toast.success("product deleted")

          }).catch((error)=>{

            console.log(error.response?.data)
          })
        }
        const logOut=()=>{
          localStorage.removeItem("token")
          toast.success("You have been logged out")
          nav("/")
        }
      
          const tok=localStorage.getItem("token")
          // console.log(tok)
  return (
    <>         <div className={styles2["admin-container"]}>
        <div className={styles2["bg-wrapper"]}>
              <div className={styles2.container1}>
                <nav className={styles2["admin-nav"]}>
                  <ul className={styles2.ulme}>
                    <li><div href="#" className={`${styles2.logo} ${styles2.admin}`}>
                      <img src="/images/logo.jpg"/>
                      <span className={styles2["nav-item"]}>Admin</span>
                      </div></li>
                    <li><div>
                    <i className={`fad bx bxs-data ${styles2.fad}`}></i>
                      <span className={`${styles2["nav-item"]} ${styles2.navv}`}>DATABASE</span>
                    </div></li>
                    <Link style={{margin:"0px",padding:"0px"}} to="/admin"><li><div>                    
                     <i className={`fas bx bxs-shopping-bag ${styles2.fas}`}></i>
                      <span className={styles2["nav-item"]}>Products</span>
                    </div></li></Link> 
                   <Link style={{margin:"0px",padding:"0px"}} to="/acustomers"><li><div>
                      <i className={`fas fas bx bx-user ${styles2.fas}`}></i>
                      <span className={styles2["nav-item"]}>Customers</span>
                    </div></li></Link> 
                   <Link style={{margin:"0px",padding:"0px"}} to="/aorder"> <li><div>
                      <i className={`fas bx bxs-envelope ${styles2.fas}`}></i>
                      <span className={styles2["nav-item"]}>Orders</span>
                    </div></li></Link>
                    <li><div>          
                      <i className={`bx bxs-cog ${styles2.fas}`}></i>
                      <span className={styles2["nav-item"]}>Setting</span>
                    </div></li>
            
                    <li><div className={styles2.logout} onClick={logOut}>
                      <button type='button' style={{width:"100%",backgroundColor:"transparent",textAlign:"left",color:" rgb(85, 83, 83)"}}>
                      <i className={`fas bx bxs-log-out ${styles2.fas}`}></i>
                      <span className={styles2["nav-item"]}>Log out</span>
                      </button>
                    </div></li>
                  </ul>
                </nav>
            
            
                <section className={styles2.main}>
                  <div className={styles2["main-top"]}>
                    <h1>Detail Information</h1>
                    <i className={`fi bx bxs-info-circle ${styles2.fi}`}></i>
                  </div>
                  <div className={styles2.users}>
                    <div className={styles2.card}>                    
                      <h4>Customer</h4>
                      <p>count</p>
                     <h4 className={styles2.count}>{profilecount}</h4>             
                    </div>
                    <div className={styles2.card}>                  
                      <h4>Products</h4>
                      <p>Count</p>
                     <h4 className={styles2.count}>{productcount}</h4>                                   
                    </div>
                    <div className={styles2.card}>
  
                      <h4>Orders</h4>
                      <p>count</p>
                     <h4 className={styles2.count}>{cOrderCount}</h4>                                   
                    </div>
                   
                  </div>
            
                  <section className={styles2.attendance}>
                    <div className={styles2["attendance-list"]}>
                      <div className={styles2.addpbtn}><Addproducts/></div>
                      <h1>Products List</h1>
                      <table className={styles2["table1"]}>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Brand</th>
                            <th>Date</th>                    
                            <th>Price</th>
                            <th>Discount</th>
                            <th>Image</th>                         
                            <th>More Imges</th>                        
                            <th>Similar Products</th>
                            <th>Operations</th>
                          </tr>
                        </thead>
                        <tbody>  
                          {
                              gproduct.length>0?
                              gproduct.map((res)=>(
                              <tr key={res.id}>
                              <td>{res.id}</td>
                              <td>{res.productname}</td>
                              <td>{res.brand}</td>
                              <td>{res.date}</td>
                              <td>{res.price}</td>
                              <td>{res.discount}%</td>
                              <td><div style={{width:"50px",height:"60px"}}> <img src={res.image} alt="" width="100%" height="100%" /></div></td>
                              <td><AadditionalImg pid={res.id}/></td>
                              <td><Asimiliarproducts pid={res.id}/></td>                   
                              <td style={{display:"flex",flexWrap:"nowrap",paddingTop:"9%"}}><Viewproduct pid={res.id}/><Aupdateproduct pid={res.id}/><span style={{marginLeft:"8.5%",color:"grey",position:"relative",top:"10px"}} onClick={()=>{deleting(res.id)}}><i style={{fontSize:"20px"}} className='bx  bxs-trash-alt'></i> </span> </td>
                            </tr>
                              ))
                            : 
                            <tr><td>
                              <h1>no data</h1>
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

export default Admin
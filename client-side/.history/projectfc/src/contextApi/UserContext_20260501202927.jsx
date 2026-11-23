import React, { useEffect } from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=createContext()
export const productContext=createContext()
export const orderContext=createContext()
export const customerContext=createContext()
export const bagContext=createContextt()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({user_id:null,username:null,is_admin:null})
    const [productConState,setProductConState]=useState("")
    const [orderConState,setOrderConState]=useState("")
    const [customerConState,setCustomerConState]=useState("")
    const [bagConState,setBagConState]=useState("")


    useEffect(()=>{

        const user = localStorage.getItem("username")
        const id = localStorage.getItem("user_id")
        const admin = localStorage.getItem("is_admin")

        if(user && id && admin)
        {
          setLoggedUser({user_id:id,username:user,is_admin:admin})

        }



    },[])




  return (
    <div>
        <loggedUserContext.Provider value={{loggeduser,setLoggedUser}} >
          <productContext.Provider value={{productConState,setProductConState}}>
          <orderContext.Provider value={{orderConState,setOrderConState}}>
            <customerContext.Provider value={{customerConState,setCustomerConState}}>
              <bagContext.Provider value={{bagConState,setBagConState}}>
            {children}

              </bagContext.Provider>


            </customerContext.Provider>


          </orderContext.Provider>

          </productContext.Provider>
        </loggedUserContext.Provider>
    </div>

  )
}

export default UserContext
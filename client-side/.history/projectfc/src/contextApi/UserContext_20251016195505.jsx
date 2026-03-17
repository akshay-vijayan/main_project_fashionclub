import React, { useEffect } from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=createContext()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({user_id:null,username:null,is_admin:null})


    useEffect(()=>{

        const user = localStorage.getItem("username")
        const user = localStorage.getItem("username")



    })




  return (
    <div>
        <loggedUserContext.Provider value={{loggeduser,setLoggedUser}} >
            {children}
        </loggedUserContext.Provider>
    </div>

  )
}

export default UserContext
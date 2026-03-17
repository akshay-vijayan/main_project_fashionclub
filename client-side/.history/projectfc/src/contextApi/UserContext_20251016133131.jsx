import React from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=createContext()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({user_id:null,username:null,token:null,is_staff:null})

  return (
    <div>
        <loggedUserContext.Provider value={{loggeduser,setLoggedUser}} >
            {children}
        </loggedUserContext.Provider>
    </div>

  )
}

export default UserContext
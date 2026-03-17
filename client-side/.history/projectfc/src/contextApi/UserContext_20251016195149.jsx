import React from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=createContext()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({userusername:null})




  return (
    <div>
        <loggedUserContext.Provider value={{loggeduser,setLoggedUser}} >
            {children}
        </loggedUserContext.Provider>
    </div>

  )
}

export default UserContext
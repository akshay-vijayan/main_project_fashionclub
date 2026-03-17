import React from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=createContext()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({})

  return (
    <div>
        <loggedUserContext.Provider value={loggeduser,setLogg}>
            {children}
        </loggedUserContext.Provider>
    </div>

  )
}

export default UserContext
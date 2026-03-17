import React from 'react'
import { useState,createContext } from 'react'


export const loggedUserContext=()

function UserContext({children}) {

    const [loggeduser,setLoggedUser]=useState({})

  return (
    <div>UserContext</div>
  )
}

export default UserContext
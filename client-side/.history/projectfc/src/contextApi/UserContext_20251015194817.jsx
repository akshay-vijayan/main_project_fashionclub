import React from 'react'
import { useState,createContext } from 'react'




function UserContext({children}) {

    const [usercustomer,setUserCustomer]=useState({})

  return (
    <div>UserContext</div>
  )
}

export default UserContext
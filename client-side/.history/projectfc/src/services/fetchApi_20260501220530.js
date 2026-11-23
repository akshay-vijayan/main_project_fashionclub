import commonApi from "./commonApi";

// ---------------------------authentication---------------------

export const userRegister=(data)=>{
    return commonApi("POST","http://127.0.0.1:8000/userregistration/","",data)
}
export const userLogin=(data)=>{
    return commonApi("POST","http://127.0.0.1:8000/token","",data)
}

// ----------------------------user profile----------------------


export const addUserProfile=(header,data)=>{
    return commonApi("POST","http://127.0.0.1:8000/userprofile/",header,data)
}

export const getLoggedUserProfile=(header,id)=>{   
    return commonApi("GET",`http://127.0.0.1:8000/userprofile/${id}/profileviauser/`,header,"")
}

export const getUserProfileDetails=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/userprofile/${id}/`,header,"")
}

export const putUserProfileDetails=(header,id,data)=>{
    return commonApi("PUT",`http://127.0.0.1:8000/userprofile/${id}/`,header,data)
}

export const deleteUserProfile=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/userprofile/${id}/`,header,"")
}

// --------------------------useraddress-------------------------------------------

export const addUserAddress=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/useraddress/${id}/uaddresscreation/`,header,data)
}

// defaultuseraddress
export const getUserDefaultAddress=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/useraddress/uaddressretrieving/`,header,"")
}




export const postDAddress=(header,id)=>{
    return commonApi("POST",`http://127.0.0.1:8000/useraddress/${id}/dAddress/`,header,"")
}







export const getUserAddress=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/useraddress/${id}/`,header,"")
}

export const putUserAddress=(header,id,data)=>{
    return commonApi("PUT",`http://127.0.0.1:8000/useraddress/${id}/`,header,data)
}

export const deleteUserAddress=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/useraddress/${id}/`,header,"")
}

export const addProduct=(header,data)=>{
    return commonApi("POST","http://127.0.0.1:8000/product/",header,data)
}

export const getProduct=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/product/`,header,"")
}

export const getOneProduct=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/product/${id}/`,header,"")
}

export const putProduct=(header,id,data)=>{
    return commonApi("PUT",`http://127.0.0.1:8000/product/${id}/`,header,data)
}


export const getProductsCount=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/product/productscount/`,header,"")
}
export const getProfileCount=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/userprofile/profilecount/`,header,"")
}
export const getOrderCount=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/customerorder/orderCount/`,header,"")
}







export const getProfileslist=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/userprofile/`,header,"")
}

export const deleteUserRegister=(id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/userregistration/${id}/`,"","")
}


export const searchProducts=(header,key)=>{
    return commonApi("GET",`http://127.0.0.1:8000/product/?search=${key}`,header,"")
}

export const wishedProducts=(header,pid)=>{
    return commonApi("POST",`http://127.0.0.1:8000/userprofile/${pid}/wish/`,header,"")
}

export const removewproduct=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/userprofile/${id}/removewish/`,header,"") 

}

export const deleteproduct=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/product/${id}/`,header,"") 

}



// bag
export const addBagItem=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/bag/${id}/bagitem/`,header,data)
}

export const getBagItem=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/bag/`,header,"")
}


export const getUserBItems=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/bag/${id}/userbag/`,header,"")
}



export const onedeleteBagItem=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/bag/${id}/`,header,"")
}

export const deleteAllBagItem=(header)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/bag/allitems/`,header,"")
}


export const getOneBagItem=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/bag/${id}/`,header,"")
}

export const putBagItem=(header,id,data)=>{
    return commonApi("PUT",`http://127.0.0.1:8000/bag/${id}/`,header,data)
}


export const loggedUAddress=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/useraddress/${id}/loggeduaddress/`,header,"")
}

// id is userprofile id
export const bagOrderRCreation=(header,id)=>{
    return commonApi("POST",`http://127.0.0.1:8000/bagorder/${id}/rowCreation/`,header,"")
}








export const customerOrder=(header,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/customerorder/`,header,data)
}
export const bOConnection=(header,id)=>{
    return commonApi("POST",`http://127.0.0.1:8000/bag/${id}/bOConnection/`,header,"")
}

export const copyingBag=(header,id)=>{
    return commonApi("POST",`http://127.0.0.1:8000/bagorder/${id}/rowCreation/`,header,"")
}



export const clearBagItems=(header,id)=>{
    return commonApi("DELETE",`http://127.0.0.1:8000/bag/allitems/${id}/`,header,"")
}

export const userOrders=(header,id)=>{
    return commonApi("GET",`http://127.0.0.1:8000/customerorder/${id}/getOrder/`,header,"")
}


export const orderList=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/customerorder/`,header,"")
}


export const packageDelivery=(header,id)=>{
    return commonApi("POST",`http://127.0.0.1:8000/customerorder/${id}/delivered/`,header,"")
}

export const productRating=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/productrating/${id}/rate/`,header,data)
}


export const productReview=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/productreview/${id}/review/`,header,data)
}

export const everyProduct=(header)=>{
    return commonApi("GET",`http://127.0.0.1:8000/product/`,header,"")
}
export const similarProducts=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/product/${id}/sproduct/`,header,data)
}


export const filteringProduct=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/product/${id}/filteringProducts/`,header,data)
}


export const additionalImage=(header,id,data)=>{
    return commonApi("POST",`http://127.0.0.1:8000/productimage/${id}/addproimage/`,header,data)
}




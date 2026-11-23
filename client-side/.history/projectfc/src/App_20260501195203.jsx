import './App.css'
import { Routes,Route } from "react-router-dom"
import Signup from './pages/Signup'
import Home from './pages/Home'
import Select from './pages/Select'
import Checkbox from './pages/Checkbox'
import Admin from './pages/Admin'
import Acustomers from './pages/Acustomers'
import Aorder from './pages/Aorder'
import Userprofile from './pages/Userprofile'
import Edituaddress from './pages/Edituaddress'
import Useraddress from './pages/Useraddress'
import Usercreationform from './pages/Usercreationform'
import Bag from './pages/Bag'
import Bagaddress from './pages/Bagaddress'
import Bagpayment from './pages/Bagpayment'
import Userorder from './pages/Userorder'
import Detailedproduct from './pages/Detailedproduct'
import Listproduct from './pages/Listproduct'
import Frontlistproduct from './pages/Frontlistproduct'
import Wishlist from './pages/Wishlist'
import Radiobutton from './pages/Radiobutton'
import Asimiliarproducts from './pages/Asimiliarproducts'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
function App() {
 

  return (
    <>
    <Routes>
      <Route path='check' element={<Checkbox/>}   />
      <Route path='sel' element={<Select/>}   />
      <Route path='/' element={<Signup/>}   />
      <Route path='/home' element={<Home/>}/>
      <Route path='/admin' element={<Admin/>}/>
      <Route path="/acustomers" element={<Acustomers/>}/>
      <Route path="/userprofile" element={<Userprofile/>}/>
      <Route path="/editudetails/:uid" element={<Edituaddress/>} />
      <Route path="/useraddress/:upid" element={<Useraddress/>}/>
      <Route path="/bag" element={<Bag/>}/>
      <Route path="/bagaddress/:aid" element={<Bagaddress/>}/>
      <Route path="/bagpayment/:aid" element={<Bagpayment/>}/>
      <Route path="/userorder" element={<Userorder/>}/>
      <Route path="/radio" element={<Radiobutton/>}/>
      <Route path="/detailedproduct/:did" element={<Detailedproduct/>}/>
      <Route path="/listproduct" element={<Listproduct/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
      <Route path="/userform" element={<Usercreationform/>} />
      <Route path="/frontlistproduct/:id" element={<Frontlistproduct/>} />
      <Route path="/aorder" element={<Aorder/>}/>
  


    </Routes>
    <ToastContainer/>

    
    </>
  )
}

export default App

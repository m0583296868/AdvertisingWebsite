import './App.css';
import AddProd from './Components/products/AddProd';
import UpdateProd from './Components/products/UpdateProd';
import ViewProd from './Components/products/ViewProd';
import ViewProdCart from './Components/products/ViewProdCart';
import CartList from './Components/carts/CartList';
import Login from './Components/login/Login'
import Register from './Components/login/Register'
import LogOut from './Components/login/LogOut';
import AddToCart from './Components/carts/addToCart';
import ProdList from './Components/products/ProdList';
import Layout  from './common/Layout'
import { useNavigate } from "react-router-dom"
import Navigate from "./common/Navigation"
import { BrowserRouter as Router, Route,Routes } from 'react-router-dom';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

 


function App() {
const navigate=useNavigate()
  const cli=()=>{
    
    navigate("/product")
  }
  return (
    <div className="App">
     

  <Routes>
       <Route path='/' element={<Layout/>}>
        <Route index element={<><img src={`http://localhost:6868/img/Artboard-1-copy-6-987x768.webp`} style={{width:'50%'}}/>
        <Button onClick={cli} variant="contained"style={{position:'relative',top:'-50vh',right:'-20%',fontSize:'1.5rem',background:'rgb(7, 172, 180)'}}>לכניסה</Button></>}/> 
        <Route path='/login' element={<Login/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/out' element={<LogOut/>}/>
        <Route path='/product' element={<ProdList/>}/>
        <Route path='/product/update/:id' element={<UpdateProd/>}/>
        <Route path='/product/view/:id' element={<ViewProd/>}/>
        <Route path='/product/add' element={<AddProd/>}/>
        <Route path='/addToCart/:product' element={<AddToCart/>}/>
        <Route path='/cart' element={<CartList/>}/>
        <Route path='/viewFromCart/:id' element={<ViewProdCart/>}/>


      </Route>
  </Routes>

    </div>
  );
}

export default App;

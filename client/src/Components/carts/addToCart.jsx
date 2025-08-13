import { useEffect, useState}from "react"
import Axios from "axios"
import { useNavigate,useParams,Link } from "react-router-dom"
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import * as React from 'react';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
const AddToCart=()=>{

    const navigate=useNavigate()
    const [cart,setCart]=useState([])
    const{product}=useParams()
    if(!JSON.parse(localStorage.getItem("userToken")))
        
      return<>{alert("...אופס, התחברי ואז")}<Link to ="/" style={{color:'black'}}>חזרה</Link></>
    const add=async()=>{
     
      try{ 
    const {data}= await Axios.post("http://localhost:6868/api/cart",{product},{headers:{Authorization:`Bearer ${JSON.parse(localStorage.getItem("userToken"))}`}})
    }
  catch(e)
{alert(e)} }
 
      add()

  
    return(
      
        <>

<Alert style={{fontSize:'1.3rem'}}icon={<CheckIcon fontSize="inherit" />} severity="success">
התוכנית נוספה בהצלחה
    </Alert>
      <br/>
      <Button variant="outlined" style={{color:'rgb(41, 98, 114)',marginTop:'2vh'}}onClick={b=>{navigate("/product")}}>חזרה לדף הפרסומות</Button>
      <Button variant="outlined" style={{color:'rgb(41, 98, 114)',marginTop:'2vh'}}onClick={b=>{navigate("/cart")}}><LocalGroceryStoreIcon/></Button>


        </>
    )
}
export default AddToCart
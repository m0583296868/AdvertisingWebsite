import { useNavigate,Link } from "react-router-dom"
import Button from '@mui/material/Button';
import * as React from 'react';
const LogOut=()=>{
    const navigate=useNavigate()

    if (!JSON.parse(localStorage.getItem("userToken")))
        return(<><h1>...;(לצערנו אין לך ממה לצאת</h1><Link to ="/" style={{color:'black'}}>חזרה</Link></>)
    localStorage.setItem("userToken",JSON.stringify(""))
    localStorage.setItem("name",JSON.stringify(""))

    return(
    <>
    יצאת בהצלחה

    <Button variant="outlined" style={{color:'rgb(41, 98, 114)',marginTop:'2vh'}}onClick={b=>{navigate("/")}}>חזרה</Button>

    </>
 )   
}
export default LogOut
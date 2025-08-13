import { useEffect, useState}from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import Button from '@mui/material/Button';
import * as React from 'react';
import TextField from '@mui/material/TextField';


const Register=()=>{
    const [userName,setUserName]=useState("")
    const [password,setPassword]=useState("")
    const [name,setName]=useState("")
    const [mail,setMail]=useState("")
    const [phone,setPhone]=useState("")
    const [rolse,setRolse]=useState("")
    const navigate=useNavigate()


    const submitForm =async (e)=>{
        e.preventDefault()
        try{
        const {data}= await Axios.post("http://localhost:6868/api/auth/register",{userName,password,name,mail,phone,rolse})
        alert("ברוכה הבאה! נרשמת בהצלחה")
        navigate("/login")}
        catch(e){
            alert(e)
            navigate("/")
        }
    }
    return(
        <>
טופס הרשמה<br/><br/>
        <form onSubmit={submitForm}>
        <TextField id="standard-basic" label="שם משתמש" variant="standard" onChange={(e)=>setUserName(e.target.value)}required={true}/><br/>
        <TextField id="standard-basic" type="password" label="סיסמא" variant="standard" onChange={(e)=>setPassword(e.target.value)}required={true}/><br/>
        <TextField id="standard-basic" label="שם פרטי" variant="standard" onChange={(e)=>setName(e.target.value)}required={true}/><br/>
        <TextField id="standard-basic" label="אמייל" variant="standard" onChange={(e)=>setMail(e.target.value)}required={true}/><br/>
        <TextField id="standard-basic" label="טלפון" variant="standard" onChange={(e)=>setPhone(e.target.value)}/><br/>

    <br/>
        <Button type="submit" disabled={name===""||userName===""||password===""||mail===""} style={{background:"rgb(249, 86, 68)",padding:'10px',marginBottom:'1%'}}variant="contained">
        התחברות
      </Button>
        </form>
        </>
    )
}
export default Register
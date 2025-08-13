import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link, NavLink } from "react-router-dom"
import Button from '@mui/material/Button';
import * as React from 'react';
import TextField from '@mui/material/TextField';


const Login = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const submitForm = async (e) => {
        e.preventDefault()
        try {
            const { data } = await Axios.post("http://localhost:6868/api/auth/login", { userName, password })
            localStorage.setItem("userToken", JSON.stringify(data.accessToken))
            localStorage.setItem("name", JSON.stringify(data.name))

            navigate("/")
        }
        catch (e) {
            alert(e)
            navigate("/")
        }
    }

    return (
        <>
            <Button variant="outlined" style={{ color: 'rgb(41, 98, 114)', marginTop: '2vh' }} onClick={b => { navigate("/register") }}>אני משתמשת חדשה</Button>
            <br /><br /><br />

            התחברי
            <br /><br /><br />

            <form onSubmit={submitForm}>
                <TextField id="standard-basic" label="שם משתמש" variant="standard" onChange={(e) => setUserName(e.target.value)} required={true} /><br />
                <TextField id="standard-basic" type="password" label="סיסמא" variant="standard" onChange={(e) => setPassword(e.target.value)} required={true} /><br />

                <br />       <br />
                <Button type="submit" disabled={userName === "" || password === ""} style={{ background: "rgb(249, 86, 68)", padding: '10px', marginBottom: '1%' }} variant="contained">
                    התחברות
                </Button>
            </form>
        </>
    )
}
export default Login
import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate, useParams } from "react-router-dom"
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import InitialColor from '../InitialColor';

const ViewProd = () => {
    const { id } = useParams()
    const [name, setName] = useState("")
    const [img, setImg] = useState("")
    const [cost, setCost] = useState("")
    const [long, setLong] = useState("")
    const [describe, setDescribe] = useState("")
    const [audience, setAudience] = useState("")
    const [serving, setServing] = useState("serving")
    const { f } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState("")
    const fetchProd = async () => {
        try {
            const { data } = await Axios.get(`http://localhost:6868/api/product/${id}`)
            if (!data) return console.log("not succes")
            setProduct(data)
            setCost(data.cost)
            setName(data.name)
            setLong(data.long)
            setAudience(data.audience)
            setDescribe(data.describe)
            setServing(data.serving)

            setImg(data.img)
        } catch (e) { alert(e) }
    }
    useEffect(() => {
        fetchProd()

    }, [])

    return (
        <>
            <InitialColor />
            <div className="viewProd">
                <h1 style={{ color: 'rgb(41, 98, 114)' }}>{name}</h1>
                <img src={`http://localhost:6868/img/${img}.webp`} style={{ width: '40%' }} alt="not vailed a img" /> <br />
                <h3>{serving}</h3>
                <h4>{cost} </h4>
                <h5 style={{ width: '30%' }}>{describe}</h5>
                {audience && <h5>קהל יעד: {audience}</h5>}
                {long && <h5>זמן : {long}</h5>}


                <IconButton style={{ color: 'rgb(249, 86, 68)', fontSize: '2rem' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/addToCart/${id}`)} ><AddShoppingCartIcon fontSize="inherit" /></IconButton>

            </div>
        </>
    )
}

export default ViewProd
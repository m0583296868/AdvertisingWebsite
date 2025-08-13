import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import DeleteProd from "./DeleteProd"
import { FaEdit } from "react-icons/fa"
import * as React from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProdList = () => {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()

    const fetchProd = async () => {
        try {
            const { data } = await Axios.get("http://localhost:6868/api/product")
            setProducts(data)
        }
        catch (e) { alert(e) }

    }
    useEffect(() => {
        fetchProd()

    }, [])

    if (products.length === 0) return <><h1>louding...</h1><Button variant="outlined" style={{ color: 'rgb(41, 98, 114)', marginTop: '2vh' }} onClick={b => { navigate("/product/add") }}>פרסום חדש</Button></>

    return (
        <>

            <Button variant="outlined" style={{ color: 'rgb(41, 98, 114)', marginTop: '2vh' }} onClick={b => { navigate("/product/add") }}>פרסום חדש</Button>
            <div className="divProds">
                {products.map((e) => {
                    const d = e._id
                    return (
                        <div className="divProd" style={{ gap: '2%' }}>
                            <img src={`http://localhost:6868/img/${e.img}.webp`} style={{ width: '70%', margin: '3%', borderRadius: '2%', height: '55%' }} />
                            <h2 style={{ color: 'white' }}>{e.name}</h2>
                            <h4 >{e.serving}</h4>


                            <DeleteProd id={d} fetchProd={fetchProd} />
                            <IconButton className="IconButton" aria-label="delete" size="large" onClick={byn => navigate(`/product/update/${d}`)} ><EditIcon fontSize="inherit" /></IconButton>
                            <IconButton className="IconButton" aria-label="delete" size="large" onClick={byn => navigate(`/product/view/${d}`)} ><VisibilityIcon fontSize="inherit" /></IconButton>
                            <IconButton className="IconButton" aria-label="delete" size="large" onClick={btn1 => navigate(`/addToCart/${d}`)} ><AddShoppingCartIcon fontSize="inherit" /></IconButton>


                        </div>

                    )

                })}
                <div className="divProd" style={{ gap: '2%' }}>
                    <br /><br />
                    <br /><br /><br />

                    <h2 style={{ color: 'white' }}>לפרסום שלך</h2>

                    <Button variant="outlined" style={{ color: 'white', background: 'rgb(41, 98, 114)', marginTop: '2vh', fontSize: '1.5rem' }} onClick={b => { navigate("/product/add") }}>לחצי כאן</Button>

                </div>
            </div>

        </>
    )
}

export default ProdList

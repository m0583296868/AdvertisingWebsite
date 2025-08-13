import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';


const CartList = () => {
    const [carts, setCarts] = useState([])

    const navigate = useNavigate()


    const deletedFromCart = async (id) => {

        const { data } = await Axios.delete("http://localhost:6868/api/cart",
            { data: { id: id }, headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userToken"))}` } })
    }

    const fetchCarts = async () => {

        if (!JSON.parse(localStorage.getItem("userToken")))
            return (<><h1>אין לך סל קניות</h1>   <IconButton style={{ color: 'rgb(41, 98, 114)', right: '30vw', fontSize: '3rem', marginTop: '2%' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/product`)} ><ArrowCircleLeftIcon fontSize="inherit" /></IconButton>
            </>)
        try {
            const { data } = await Axios.get("http://localhost:6868/api/cart", { headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userToken"))}` } })
            setCarts(data)
        }

        catch (e) {
            alert(e)
        }
    }

    useEffect(() => {

        fetchCarts()
    }, [])
    if (!JSON.parse(localStorage.getItem("userToken")))
        return (<><h1>:(אין לך סל קניות</h1>   <IconButton style={{ color: 'rgb(41, 98, 114)', right: '30vw', fontSize: '3rem' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/product`)} ><ArrowCircleLeftIcon fontSize="inherit" /></IconButton>
        </>)
    else if (carts.length === 0) return <>   <IconButton style={{ color: 'rgb(41, 98, 114)', right: '30vw', fontSize: '3rem', marginTop: '2%' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/product`)} ><ArrowCircleLeftIcon fontSize="inherit" /></IconButton>
        <h1>louding...</h1></>
    return (
        <>
            <h1>סל התוכניות</h1>
            <IconButton style={{ color: 'rgb(41, 98, 114)', right: '30vw', fontSize: '3rem', marginTop: '2%' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/product`)} ><ArrowCircleLeftIcon fontSize="inherit" /></IconButton>


            <div >

                {carts.map((e) => {
                    if (e.product != null)
                        return (
                            <div className="divProdCart">
                                <img src={`http://localhost:6868/img/${e.product.img}.webp`} style={{ width: '10%', margin: '0.5%', borderRadius: '2%', height: '95%' }} />
                                <h3 style={{ color: 'white' }}>{e.product.name}</h3>
                                <h4>{e.product.cost}</h4>
                                <IconButton className="IconButton" aria-label="delete" style={{ position: 'absolute', left: '25%' }} size="large" onClick={byn => navigate(`/viewFromCart/${e.product._id}`)} ><VisibilityIcon fontSize="inherit" /></IconButton>

                                <IconButton onClick={de => {
                                    deletedFromCart(e._id)
                                    alert("הוסר בהצלחה")
                                    fetchCarts()
                                }} aria-label="delete" size="large" style={{ position: 'absolute', left: '20%' }} >
                                    <DeleteIcon fontSize="inherit" />
                                </IconButton>
                            </div>
                        )
                    else (
                        deletedFromCart(e._id)
                    )

                })
                }
            </div>

            <Button variant="contained" onClick={f => navigate("/pay")} style={{ background: 'rgb(249, 86, 68)', fontSize: '1.3rem', marginBottom: '15px' }}>לתשלום</Button>


        </>
    )
}

export default CartList


import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import Axios from "axios"
const DeleteProd = ({ id, fetchProd }) => {



    const deleted = async () => {

        if (!JSON.parse(localStorage.getItem("userToken")))
            return (<>{alert("...אופס, התחברי ואז")}<Link style={{ color: 'black' }} to="/">חזרה</Link></>)
        try {
            const { data } = await Axios.delete("http://localhost:6868/api/product",
                { data: { id: id }, headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("userToken"))}` } })
            alert("נמחק בהצלחה")
            fetchProd()
        }
        catch (e) { alert(e) }
    }

    return (
        <>

            <IconButton className="IconButton" aria-label="delete" size="large" onClick={deleted} >
                <DeleteIcon fontSize="inherit" />
            </IconButton>
            {/* <button ><MdDelete/></button> */}


        </>
    )
}
export default DeleteProd
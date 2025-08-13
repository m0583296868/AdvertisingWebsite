import { useDispatch, useSelector } from "react-redux"
import { getWBlue } from "../Store/ColorSlice"
import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import { useNavigate } from "react-router-dom"

const InitialColor = () => {
    const color = useSelector((x) => x.ColorSlice.WBlou)
    const dispatch = useDispatch()
    dispatch(getWBlue())
    const navigate = useNavigate()

    //alert(color)
    return (<IconButton style={{ color: color, right: '30vw', fontSize: '3rem', marginTop: '2%' }} aria-label="delete" size="large" onClick={btn1 => navigate(`/product`)} ><ArrowCircleLeftIcon fontSize="inherit" /></IconButton>)

}

export default InitialColor
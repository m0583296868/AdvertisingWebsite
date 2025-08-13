import { Link,NavLink } from "react-router-dom"
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
const Navigat=()=>{
    
    const name=JSON.parse(localStorage.getItem("name"))||"none"

return<>
 <ButtonGroup variant="contained" aria-label="Basic button group" style={{width:'100vw',justifyContent:'center'}}> 
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/cart"> <ShoppingCartIcon/> </NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/login">הרשמה/התחברות</NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/out"> יציאה </NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/product">תוכניות והפקות</NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}> <NavLink to="/product/add"> הוספת פרסום</NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/"> דף הבית</NavLink></Button>
      <Button style={{background:'rgb(7, 172, 180)'}}><NavLink to="/">!שלום {name}</NavLink></Button>


    </ButtonGroup>




</>
}
export default Navigat

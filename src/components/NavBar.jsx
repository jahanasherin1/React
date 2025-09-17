import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h1>MyApp</h1>&nbsp;&nbsp;
                <Link to="/login">
                <Button variant ="contained">Login</Button> </Link>&nbsp;&nbsp;
                <Link to="/signup">
               <Button variant ="contained">SignUp</Button></Link>&nbsp;&nbsp;
               <Link to="/GetTable">
               <Button variant='contained'>Table</Button></Link>&nbsp;&nbsp;      
               <Link to="/StateBasics">
               <Button variant='contained'>State</Button></Link>&nbsp;&nbsp; 
               <Link to="/Counter">
               <Button variant='contained'>Counter</Button></Link>&nbsp;&nbsp;   
               <Link to="/Buttons">
               <Button variant='contained'>Buttons</Button></Link>&nbsp;&nbsp; 
               <Link to="/Product">
               <Button variant='contained'>Product</Button></Link>  
            </Toolbar>
        </AppBar>
    </div>
  )
}
export default NavBar
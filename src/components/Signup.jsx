import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h2>SignUp page</h2>
        <TextField label="username" variant="outlined"/>
     <br /><br />
        <TextField id="outlined-password-input" label="password" type="password" autoComplete="current-password"/>
        <br /><br />
        <Button variant="outlined">SignUp</Button>
    </div>
  )
}

export default Signup
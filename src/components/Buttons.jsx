import { Button } from '@mui/material'
import React, { useState } from 'react'

const Buttons = () => {
        var[a,seta]=useState()
        
    
    const clicka=()=>{
        seta("React")
    }

    const clickb=()=>{
        seta("Angular")
    }
    const clickc=()=>{
        seta("Nest")
    }
  return (
    <div>
        <br /><br />
        <h2>Welcome {a}</h2>
        <Button variant='contained' onClick={clicka}>React</Button>&nbsp;&nbsp;
        <Button variant='contained' onClick={clickb}>Angular</Button>&nbsp;&nbsp;
        <Button variant='contained' onClick={clickc}>Nest</Button>
    </div>
)
}

export default Buttons
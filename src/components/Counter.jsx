import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    var[c,setc]=useState(0)

    const clicka=()=>{
        setc(c+1)
    }

    const clickb=()=>{
        setc(c-1)
    }


  return (
    <div>
        <h1>Counter</h1>
        <br /><br />
        <Button variant='contained' onClick={clicka}>+</Button>&nbsp;&nbsp;
        <text>{c}</text>&nbsp;&nbsp;
        <Button variant='contained' onClick={clickb}>-</Button>
    </div>
  )
}

export default Counter
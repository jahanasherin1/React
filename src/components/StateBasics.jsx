import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    var[a,seta]=useState("Jahana")
    var[b,setb]=useState()

    //function
    const changeName=(e)=>{
        console.log(e.target.value)
        seta(e.target.value)

    }
    const clickName=(e)=>{
        setb(a) 
    }

  return (
    <div>
     <h1>Welcome {b}</h1>
     <TextField variant='outlined' onChange={changeName}/>
     <br /><br />
     <Button variant='outlined' onClick={clickName}>Click</Button>
    </div>
  )
}

export default StateBasics
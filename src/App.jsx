import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import NavBar from './components/NavBar'
import Signup from './components/Signup'
import { Route, Routes } from 'react-router-dom'
import GetTable from './components/GetTable'
import StateBasics from './components/StateBasics'
import Counter from './components/Counter'
import Buttons from './components/Buttons'
import Product from './components/Product'
function App() {
  const [count, setCount] = useState(100)

  return (
    <>
    <br /><br />
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/GetTable' element={<GetTable/>}/>
      <Route path='/StateBasics' element={<StateBasics/>}/>
      <Route path='/Counter' element={<Counter/>}/>
      <Route path='/Buttons' element={<Buttons/>}/>
      <Route path='/Product' element={<Product/>}/>
    </Routes>


    <NavBar></NavBar>
      
    </>
  )
}

export default App

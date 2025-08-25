import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import Add from './components/Add'


const App = () => {
  return (
   <>
    <Navbar/>
    <Routes>
      <Route>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/add' element={<Add/>}></Route>

      </Route>
    </Routes>
   </>
  )
}

export default App
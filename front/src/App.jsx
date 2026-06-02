import React, { useEffect,useSate } from 'react'
import { BrowserRouter as Router,Navigate,Outlet,Route,Routes } from 'react-router-dom'
import Login from './pages/Login'
import Employee from './pages/Employee'
import Register from './pages/Register'
import Post from './pages/Post'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element= {<Login />} />
        <Route path='/login' element= {<Login />} />
        <Route path='/employee' element = {< Employee/>} />
        <Route path='/register' element = {<Register />} />
        <Route path='/post' element = {<Post />} />
      </Routes>
    </Router>
  )
}

export default App
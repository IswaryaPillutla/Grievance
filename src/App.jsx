import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Router , Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Signup from './Pages/Signup.jsx'
import Header from './Components/Header.jsx'
import PrivateRoute from "./Components/PrivateRoute";
import Dashboard from './Pages/Dashboard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
      <Routes>
      
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />

         <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  )
}

export default App

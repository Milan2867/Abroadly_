import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Myprofile from './pages/Myprofile'
import OurServices from './pages/OurServices'
import University from './pages/University'
import MyAppointments from './pages/MyAppointments'
import Navbar from './components/navBar'
import Footer from './components/footer'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/university' element={<University/>} />
        <Route path='/university/:speciality' element={<University/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/my-profile' element={<Myprofile/>} />
        <Route path='/my-appointments' element={<MyAppointments/>} />
        <Route path='/appointment/:colId' element={<OurServices/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App

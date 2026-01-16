import React from 'react'
import Navbar from './components/Navbar.jsx'
import {Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AllHotels from './pages/AllHotels.jsx';
import RoomDetails from './pages/RoomDetails.jsx';
import MyBookings from './pages/MyBookings.jsx';

export default function App() {

  const isDashboard = useLocation().pathname.startsWith('/dashboard');
  return (
    <>
    {!isDashboard && <Navbar />}
    <div className='min-h-[100vh]'>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/hotels' element={<AllHotels/>} />
        <Route path='/rooms/:id' element={<RoomDetails/>}/>
        <Route path='/my-bookings' element={<MyBookings/>}/>
      </Routes>
    </div>
    </>
  )
}

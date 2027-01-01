import {Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindArtisans from "./pages/FindArtisans";
import BookingForm from "./components/BookingForm";
import React from 'react'
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"

const App = () => {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element ={<Home/>} />
      <Route path="/find-artisan" element={<FindArtisans/>} />
      <Route path="/booking-preview" element={<BookingForm/>} />
    </Routes>
    <Footer />
    </>
  )
}
export default App

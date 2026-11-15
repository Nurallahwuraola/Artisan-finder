import {Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindArtisans from "./pages/FindArtisans";
import BookingForm from "./components/BookingForm";
import React from 'react'

const App = () => {
  return (
    <Routes>
      <Route path="/" element ={<Home/>} />
      <Route path="/find-artisan" element={<FindArtisans/>} />
      <Route path="/booking-preview" element={<BookingForm/>} />
    </Routes>
  );
};

export default App;
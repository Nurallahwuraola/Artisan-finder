import {Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindArtisans from "./pages/FindArtisans";
import React from 'react'

const App = () => {
  return (
    <Routes>
      <Route path="/" element ={<Home/>} />
      <Route path="/find-artisan" element={<FindArtisans/>} />
    </Routes>
  );
};

export default App;
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import BikeRental from "./pages/BikeRental";
import CarRental from "./pages/CarRental";
import FurnitureRental from "./pages/FurnitureRental";
import HouseRental from "./pages/HouseRental";
import BikeDetails from "./details/BikeDetails";
import CarDetails from "./details/CarDetails";
import HomeDetails from "./details/HomeDetails";
import FurnitureDetails from "./details/FurnitureDetails";
import Login from "./components/Login";
import Register from "./components/Register";
import GetStart from "./components/GetStart";

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/about" element={<About />} />
        <Route path="/car-rental" element={<CarRental />} />
        <Route path="/bike-rental" element={<BikeRental />} />
        <Route path="/house-rental" element={<HouseRental />} />
        <Route path="/furniture-rental" element={<FurnitureRental />} />
        <Route path="/bike-details" element={<BikeDetails />} />
        <Route path="/car-details" element={<CarDetails />} />
        <Route path="/home-details" element={<HomeDetails />} />
        <Route path="/furniture-details" element={<FurnitureDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/booking" element={<GetStart />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
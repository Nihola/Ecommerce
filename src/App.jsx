import React, { StrictMode } from "react";
import {useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import axios from "axios";

const App = () => {
  const [location, setLocation] = React.useState(null);
  const [openDropdown, setOpenDropdown] = React.useState(false);

const getLocation = () => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;

        const { data } = await axios.get(
          `https://nominatim.openstreetmap.org/reverse`,
          {
            params: {
              lat: latitude,
              lon: longitude,
              format: "json",
            },
          }
        );

        setLocation(data.address);
        setOpenDropdown(false);
        console.log(data.address);
      } catch (err) {
        console.log(err);
      }
    },
    (err) => {
      console.log(err.message);
    }
  );
};

useEffect(()=>{
  getLocation();
},[]) 

  return (
    <StrictMode>
   
        <Router>
          <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </Router>
      
    </StrictMode>
  )
};

export default App;
 
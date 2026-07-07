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

  const getLocation = async ()=>{
  navigator.geolocation.getCurrentPosition( async position=>{
     const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
    console.log(position.coords.latitude, position.coords.longitude);
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
    try{
      const location = await axios.get(url);
      const exactLocation = location.data.address;
      setOpenDropdown(false);
      setLocation(exactLocation);
      console.log(exactLocation);

    }catch(error){
      console.log(error);
    }
  })
}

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
 
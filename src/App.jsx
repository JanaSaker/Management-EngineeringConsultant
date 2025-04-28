// src/App.js
import React, { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import WOW from 'wowjs';
import 'animate.css';
import '../lib/animate/animate.css';
import AboutUsPage from './Pages/AboutUsPage';
import HomePage from './Pages/HomePage';
import Footer from './Components/Footer';
import ContactUs from './Pages/ContactUsPage';
// import SpecialProjects from './Components/Projects/SpecialProjects';
// import Infrastructure from './Components/Projects/Infrastructure';
// import Hotels from './Components/Projects/Hotels';
// import Buildings from './Components/Projects/Buildings';
import Projects from './Components/Projects'


function App() {
  useEffect(() => {
    new WOW.WOW({ live: false }).init();
  }, []);

  return (
    <>
      {/* Spinner */}
      {/* <div
        id="spinner"
        className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center"
      >
        <div
          className="spinner-border position-relative text-primary"
          style={{ width: '6rem', height: '6rem' }}
          role="status"
        ></div>
        <img
          className="position-absolute top-50 start-50 translate-middle"
          src="img/icons/icon-1.png"
          alt="Icon"
        />
      </div> */}

      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/about-us" element={<AboutUsPage />} />
  {/* <Route path="/projects/buildings" element={<Buildings />} />
  <Route path="/projects/special-projects" element={<SpecialProjects />} />
  <Route path="/projects/infrastructure" element={<Infrastructure />} />
  <Route path="/projects/hotels" element={<Hotels/>} /> */}
        <Route path="/projects/:link" element={<Projects />} />\
  <Route path="/contact" element={<ContactUs />} />
</Routes>

      <Footer/>
    </>
  );
}

export default App;

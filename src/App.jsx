// src/App.jsx
import React, { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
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
import Projects from './Components/Projects';

function App() {
  useEffect(() => {
    import('wowjs').then(({ WOW }) => {
      new WOW().init();
    });
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        {/* <Route path="/projects/buildings" element={<Buildings />} />
        <Route path="/projects/special-projects" element={<SpecialProjects />} />
        <Route path="/projects/infrastructure" element={<Infrastructure />} />
        <Route path="/projects/hotels" element={<Hotels />} /> */}
        <Route path="/projects/:link" element={<Projects />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;

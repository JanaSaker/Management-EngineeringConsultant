
import React from 'react';
import { Link } from 'react-router-dom';
import AboutUs from '../Components/AboutUs';
import ChooseUs from '../Components/ChooseUs';

function AboutUsPage() {
  return (
    <>
    <div className="container-fluid page-header py-0 mb-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <h1 className="display-1 text-white animated slideInDown">About Us</h1>
        <nav aria-label="breadcrumb animated slideInDown">
          {/* <ol className="breadcrumb text-uppercase mb-0">
            <li className="breadcrumb-item">
              <Link className="text-white" to="/">Home</Link>
            </li>
            <li className="breadcrumb-item text-primary active" aria-current="page">
              About
            </li>
          </ol> */}
        </nav>
      </div>
    </div>
    <AboutUs/>
    <div className='choose-us'>
    <ChooseUs/>
    </div>
    </>
  );
}

export default AboutUsPage;
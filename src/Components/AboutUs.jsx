import React from 'react';
import CounterUp from './CounterUp'; // Import the custom CounterUp component
import "../../css/style.css";

function AboutUs() {
  return (
    <>
      {/* About Us Section */}
      <div className="container-xxl py-5  animated fadeInUp">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <div className="about-img">
                <img className="img-fluid" src="img/about-1.jpg" alt="About Image 1" />
                <img className="img-fluid" src="img/about-2.jpg" alt="About Image 2" />
              </div>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <h4 className="section-title">About Us</h4>
              <h1 className="display-5 mb-4">A Creative Architecture Agency For Your Dream Home</h1>
              <p>
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet.
              </p>
              <p className="mb-4">
                Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam rebum amet diam ipsum. Clita clita labore, dolor duo nonumy clita sit at, sed sit sanctus dolor eos.
              </p>
              <div className="d-flex align-items-center mb-5">
                <div className="d-flex flex-shrink-0 align-items-center justify-content-center border border-5 border-primary" style={{ width: "120px", height: "120px" }}>
                  <CounterUp start={0} end={25} duration={2000} />
                </div>
                <div className="ps-4">
                  <h3>Years</h3>
                  <h3>Working</h3>
                  <h3 className="mb-0">Experience</h3>
                </div>
              </div>
           
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutUs;

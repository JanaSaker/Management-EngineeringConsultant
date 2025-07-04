import React from 'react';
import CounterUp from './CounterUp'; 
import "../../css/style.css";
import about1 from '../assets/AboutUs/PHOTO 9.jpg';
import about2 from '../assets/AboutUs/PHOTO 8.jpg';

function AboutUs() {
  return (
    <div className="container-xxl py-3 animated fadeInUp">
      <div className="container">
        <div className="row g-5 flex-column-reverse flex-lg-row">
          {/* Images Column */}
          <div className="col-lg-6">
            <div className="about-img">
              <img
                className="img-fluid mb-3"
                src={about1}
                alt="About Image 1"
                style={{ objectFit: 'cover', borderRadius: '10px' }}
              />
              <img
                className="img-fluid"
                src={about2}
                alt="About Image 2"
                style={{ objectFit: 'cover', borderRadius: '10px' }}
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="col-lg-6">
            <h4 className="section-title">Who we are?</h4>
            <h1 className="display-5 mb-4">
              A Creative Architecture / Project Management For Your Dream Projects
            </h1>
            <p>
              Since our founding in 2001, MEC has grown into a trusted name in engineering consultancy, contract administration, and project management...
            </p>
            <ul className="mb-4">
              <li><strong>Client-First:</strong> Your vision leads the way—we make it happen.</li>
              <li><strong>Streamlined Process:</strong> Combined consultancy and contracting for smooth execution.</li>
              <li><strong>Smart Design:</strong> Creative concepts with real-world functionality.</li>
              <li><strong>Delivered Right:</strong> On time, within budget, and always with pride.</li>
            </ul>

            <div className="d-flex align-items-center mb-5">
              <div
                className="d-flex flex-shrink-0 align-items-center justify-content-center border border-5 border-primary"
                style={{ width: "120px", height: "120px" }}
              >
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
  );
}

export default AboutUs;

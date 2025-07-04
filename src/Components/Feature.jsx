import React from 'react'

import icon1 from '../assets/icon/icon-2.png'
import icon2 from '../assets/icon/icon-3.png'
import icon3 from '../assets/icon/icon-4.png'

function Feature() {
  return (
    <div className="container-xxl py-1">
    <div className="container pt-5 animated fadeInUp">
      <div className="row g-4">
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
          <div className="fact-item text-center bg-light h-100 p-5 pt-0 ">
            <div className="fact-icon">
              <img src={icon1} alt="Icon" />
            </div>
            <h3 className="mb-3">Design Approach</h3>
            <p className="mb-0">
            We craft smart, functional, and sustainable designs tailored to each project’s unique requirements—laying the foundation for success from the very start.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
          <div className="fact-item text-center bg-light h-100 p-5 pt-0">
            <div className="fact-icon">
              <img src={icon2}alt="Icon" />
            </div>
            <h3 className="mb-3">Innovative Solutions</h3>
            <p className="mb-0">
            Our team applies creative thinking and advanced engineering techniques to solve complex challenges and drive construction excellence.            </p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
          <div className="fact-item text-center bg-light h-100 p-5 pt-0">
            <div className="fact-icon">
              <img src={icon3} alt="Icon" />
            </div>
            <h3 className="mb-3">Project Management</h3>
            <p className="mb-0">
            From planning to execution, we ensure every phase of your project is efficiently managed, meeting timelines, budgets, and quality standards.            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Feature
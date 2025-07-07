import React from 'react';
import icoservice1 from '../../src/assets/icon/icon-5.png';
import icoservice2 from '../../src/assets/icon/icon-6.png';
import icoservice3 from '../../src/assets/icon/icon-7.png';
import icoservice4 from '../../src/assets/icon/icon-8.png';
import icoservice5 from '../../src/assets/icon/icon-9.png';
import icoservice6 from '../../src/assets/icon/icon-10.png';

import services1 from '../../src/assets/service/service-1.jpg';
import services2 from '../../src/assets/service/service-2.jpg';
import services3 from '../../src/assets/service/service-3.jpg';
import services4 from '../../src/assets/service/service-4.jpg';
import services5 from '../../src/assets/service/service-5.jpg';
import services6 from '../../src/assets/service/service-6.jpg';

const services = [
  {
    title: 'Tendering & Procurement',
    description: 'Innovative and sustainable design solutions tailored to meet modern needs while preserving aesthetic integrity.',
    image: services1,
    icon: icoservice1,
    link: '#'
  },
  {
    title: 'Supervision & Contract Administration',
    description: 'Realistic visualizations that bring designs to life through detailed architectural walkthroughs and animated concepts.',
    image: services2,
    icon: icoservice2,
    link: '#'
  },
  {
    title: 'Project & Construction Management',
    description: 'Functional and efficient layout planning customized for comfort, lifestyle, and future growth.',
    image: services3,
    icon: icoservice3,
    link: '#'
  },
  {
    title: 'Client Representation',
    description: 'Creative, client-focused interiors that combine style, comfort, and purposeful space usage.',
    image: services4,
    icon: icoservice4,
    link: '#'
  },
  {
    title: 'Claims & Delay Analysis',
    description: 'Transforming existing spaces with strategic upgrades that enhance function, beauty, and value.',
    image: services5,
    icon: icoservice5,
    link: '#'
  },
  {
    title: 'Construction',
    description: 'Reliable, high-quality construction services executed with precision, professionalism, and safety.',
    image: services6,
    icon: icoservice6,
    link: '#'
  },
];

const OurServices = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div
          className="text-center mx-auto mb-5 wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: '600px' }}
        >
          <h4 className="section-title">Our Services</h4>
          <h1 className="display-5 mb-4">We Focused On Consulting Excellence</h1>
        </div>
        <div className="row g-4">
          {services.map((service, index) => (
            <div
              className={`col-lg-4 col-md-6 wow fadeInUp`}
              data-wow-delay={`${0.1 + index * 0.2}s`}
              key={index}
            >
              <div className="service-item d-flex position-relative text-center h-100">
                <img className="bg-img" src={service.image} alt={service.title} />
                <div className="service-text p-5">
                  <img className="mb-4" src={service.icon} alt="Icon" />
                  <h3 className="mb-3">{service.title}</h3>
                  <p className="mb-4">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;

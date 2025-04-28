import React from 'react';

const services = [
  {
    title: 'Architecture',
    description: 'Innovative and sustainable design solutions tailored to meet modern needs while preserving aesthetic integrity.',
    image: 'img/service-1.jpg',
    icon: 'img/icons/icon-5.png',
    link: '#'
  },
  {
    title: '3D Animation',
    description: 'Realistic visualizations that bring designs to life through detailed architectural walkthroughs and animated concepts.',
    image: 'img/service-2.jpg',
    icon: 'img/icons/icon-6.png',
    link: '#'
  },
  {
    title: 'House Planning',
    description: 'Functional and efficient layout planning customized for comfort, lifestyle, and future growth.',
    image: 'img/service-3.jpg',
    icon: 'img/icons/icon-7.png',
    link: '#'
  },
  {
    title: 'Interior Design',
    description: 'Creative, client-focused interiors that combine style, comfort, and purposeful space usage.',
    image: 'img/service-4.jpg',
    icon: 'img/icons/icon-8.png',
    link: '#'
  },
  {
    title: 'Renovation',
    description: 'Transforming existing spaces with strategic upgrades that enhance function, beauty, and value.',
    image: 'img/service-5.jpg',
    icon: 'img/icons/icon-9.png',
    link: '#'
  },
  {
    title: 'Construction',
    description: 'Reliable, high-quality construction services executed with precision, professionalism, and safety.',
    image: 'img/service-6.jpg',
    icon: 'img/icons/icon-10.png',
    link: '#'
  },
];

const OurServices = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
          <h4 className="section-title">Our Services</h4>
          <h1 className="display-5 mb-4">We Focused On Modern Architecture And Interior Design</h1>
        </div>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className={`col-lg-4 col-md-6 wow fadeInUp`} data-wow-delay={`${0.1 + index * 0.2}s`} key={index}>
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

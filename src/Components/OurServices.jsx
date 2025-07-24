// import React from 'react';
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
    description: 'We ensure transparent prequalification phase, bidding process and tender analysis and award in addition to cost-effective sourcing, and timely delivery of materials and services to keep your project on track and within budget.',
    image: services1,
    icon: icoservice1,
    link: '#'
  },
  {
    title: 'Supervision & Contract Administration',
    description: 'We oversee every phase of your project with emphasis on quality execution, compliance with specifications, and smooth coordination between all parties from project onset to contract closure.',
    image: services2,
    icon: icoservice2,
    link: '#'
  },
  {
    title: 'Project & Construction Management',
    description: 'Planning every step of the construction process—coordinating teams, timelines, and resources with strict cost and time control are the cornerstone for efficient execution, high-quality outcomes, and complete client satisfaction through smart resource allocation.',
    image: services3,
    icon: icoservice3,
    link: '#'
  },
  {
    title: 'Client Representation',
    description: 'At every stage of the project our Clients vision, standards, and interests are upheld through clear communication, informed decision-making, and effective project oversight.',
    image: services4,
    icon: icoservice4,
    link: '#'
  },
  {
    title: 'Claims & Delay Analysis',
    description: 'We identify potential issues before they escalate into claims and thoroughly analyze their particulars with a focus on historical shortcomings, contractual obligations, delays, and cost impacts to safeguard the Client’s interests.',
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

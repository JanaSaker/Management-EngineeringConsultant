import React from 'react';

const features = [
  {
    title: 'Design Approach',
    description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
    icon: 'img/icons/icon-2.png',
  },
  {
    title: 'Innovative Solutions',
    description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
    icon: 'img/icons/icon-3.png',
  },
  {
    title: 'Project Management',
    description: 'Erat ipsum justo amet duo et elitr dolor, est duo duo eos lorem sed diam stet diam sed stet.',
    icon: 'img/icons/icon-4.png',
  },
];

const ChooseUs = () => {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <h4 className="section-title">Why Choose Us!</h4>
            <h1 className="display-5 mb-4">Why You Should Trust Us? Learn More About Us!</h1>
            <p className="mb-4">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet.
            </p>
            <div className="row g-4">
              {features.map((feature, index) => (
                <div className="col-12" key={index}>
                  <div className="d-flex align-items-start">
                    <img className="flex-shrink-0" src={feature.icon} alt="Icon" />
                    <div className="ms-4">
                      <h3>{feature.title}</h3>
                      <p className="mb-0">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="feature-img">
              <img className="img-fluid" src="img/about-2.jpg" alt="About Image 1" />
              <img className="img-fluid" src="img/about-1.jpg" alt="About Image 2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseUs;

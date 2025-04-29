import React from 'react';
import about3 from  '../assets/AboutUs/PHOTO 3.jpg'
import about4 from '../assets/AboutUs/PHOTO 1.jpg'
import icoabout1 from '../assets/icon/icon-2.png'
import icoabout2 from '../assets/icon/icon-3.png'
import icoabout3 from '../assets/icon/icon-4.png'


const features = [
  {
    title: 'Design Approach',
    description: 'We prioritize functional creativity, merging architectural flair with engineering precision for efficient, beautiful spaces.',
    icon:icoabout1,
  },
  {
    title: 'Innovative Solutions',
    description: 'MEC delivers forward-thinking strategies that meet complex project needs with smart, scalable designs.',
    icon: icoabout2,
  },
  {
    title: 'Project Management',
    description: 'From planning to completion, our team ensures every project stays on track, on budget, and aligned with client goals.',
    icon:icoabout3,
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
            At MEC, we are committed to delivering innovative, technically proficient, and strategically planned solutions 
              that ensure the successful execution of projects across a wide range of sectors. 
              Our services span the entire project lifecycle: from feasibility studies, design, and bid assessments to risk evaluations, 
              construction supervision, and quality control—each phase managed to the highest standards.            </p>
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
              <img className="img-fluid" src={about3} alt="About Image 1"  style={{ objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' }} />
              <img className="img-fluid" src={about4} alt="About Image 2"  style={{ objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseUs;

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
            <h4 className="section-title">What We do?</h4>
            <h1 className="display-5 mb-4">Why You Should Trust Us? Learn More About Us!</h1>
            <p className="mb-4">
         At MEC, we deliver end-to-end services throughout the project lifecycle—from feasibility and design review to bid evaluation, construction supervision, and quality control. We apply strategic insight, technical rigor, and industry best practices to ensure our clients’ goals are achieved on time and within budget. For small to mid-sized projects… </p>
            <p className="mb-4">
           Driven by a team of experienced engineers, consultants, and project managers, MEC is built on a foundation of technical excellence and a deep understanding of the industry. We thrive on solving challenges, maximizing value, and transforming complexity into clarity.
            </p>
            <p className="mb-4">
              MEC operates on the core values of Integrity, Excellence, Client Focus, and Reliability. These principles define our relationships, shape our decisions, and fuel our long-term client partnerships. We do not just manage projects.
              </p>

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

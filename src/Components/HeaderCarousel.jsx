
import { useEffect } from 'react';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import "../../lib/owlcarousel/assets/owl.carousel.css"
import "../../lib/owlcarousel/assets/owl.theme.default.min.css"
import "../../lib/owlcarousel/assets/owl.theme.default.css"
import "../../lib/owlcarousel/assets/owl.theme.green.css"
import "../../lib/owlcarousel/assets/owl.theme.green.min.css"
import "../../css/style.css"

import 'owl.carousel/dist/owl.carousel.min.js';
import carousel1 from '../../src/assets/Carousel/building.jpg'

import carousel2 from '../../src/assets/Carousel/hotel.jpg'
import carousel3 from '../../src/assets/Carousel/specialProjects.jpg'
import carousel4 from '../../src/assets/Carousel/infrastructure.jpg'
// import AboutUs from './AboutUs';


function HeaderCarousel() {
    useEffect(() => {
      }, []);
    
      const options = {
        loop: true,
        margin: 10,
        nav: true,
        items: 1,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3700,
        autoplayHoverPause: false, 
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',

      };
      const slider = [
        {
          id: 1,
          image: carousel1,
          title: " Modern Residential Villas",
          subtitle:
            "A thoughtfully designed residential community featuring contemporary villas that blend functionality with aesthetic simplicity. These homes offer comfortable living environments enhanced by clean architectural forms, warm exteriors, and efficient space planning—ideal for modern families seeking both style and practicality.",
          link: "/projects/buildings",
          },
        {
          id: 2,
          image: carousel2,
          title: " Nature Meets Comfort",
          subtitle:
            " An intimate urban hotel that delivers tailored experiences for every guest.",
            link: "/projects/hotels",

        },
        {
          id: 3,
          image: carousel3,
          title: "Executive Meeting Space",
          subtitle:
         " A sleek and functional conference room tailored for high-profile meetings and strategic planning sessions. This special project highlights MEC Consultant’s ability to design professional environments that combine elegance, acoustic control, and ergonomic comfort. It reflects our commitment to crafting spaces that empower communication, innovation, and leadership."  ,
         link: "/projects/special-projects",
 
             },
        {
          id: 4,
          image:carousel4,
          title: "Vision in Design",
          subtitle:
            " A bold, temporary structure created for international exhibition events.",
          link: "/projects/infrastructure",

        },
      ];
      return (
        <>
        <div className="container-fluid p-0 pb-5 wow fadeIn" data-wow-delay="0.1s">
            
          <OwlCarousel className="owl-carousel header-carousel position-relative" {...options}>
          {slider.map((item)=>(
  <div key={item.id} className="owl-carousel-item position-relative">
  <img className="img-fluid" src={item.image} alt="Carousel 1" />
  <div className="owl-carousel-inner">
    <div className="container">
      <div className="row justify-content-start">
        <div className="col-10 col-lg-8">
          <h1 className="display-1 text-white animated slideInDown">
           {item.title}
          </h1>
          <p className="fs-5 fw-medium text-white mb-4 pb-3">
           {item.subtitle}
          </p>
          <a href={item.link} className="btn btn-primary text-navy py-3 px-5 animated slideInLeft">
          Read More
          </a>

        </div>
      </div>
    </div>
  </div>
</div>
          ))}  
          </OwlCarousel>
        </div>
        
        </>
      );
    };
    


export default HeaderCarousel


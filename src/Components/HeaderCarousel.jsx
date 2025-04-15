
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
import AboutUs from './AboutUs';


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
          image: "img/carousel-1.jpg",
          title: "Engineering & Project Management Experts",
          subtitle:
            "Empowering construction success through expert design, planning, and dedicated client collaboration.",
        },
        {
          id: 2,
          image: "img/carousel-2.jpg",
          title: "Best Architecture And Interior Design Services",
          subtitle:
            "Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.",
        },
        {
          id: 3,
          image: "img/carousel-1.jpg",
          title: "Innovative Building Solutions",
          subtitle:
            "Revolutionizing construction through innovation, efficiency, and sustainable design practices.",
        },
        {
          id: 4,
          image: "img/carousel-1.jpg",
          title: "Client-Focused Project Planning",
          subtitle:
            "We prioritize your vision with tailored strategies and collaborative project planning.",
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
          <a href="#" className="btn btn-primary text-navy py-3 px-5 animated slideInLeft">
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
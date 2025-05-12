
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
import carousel3 from '../../src/assets/Carousel/special.jpg'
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
        autoplayTimeout: 4200,
        autoplayHoverPause: true, 
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',

      };
      const slider = [
        {
          id: 1,
          image: carousel3,
          title: "Innovative Design",
          subtitle:
         "This distinctive enclosed walkway showcases advanced engineering and architectural creativity, reflecting our commitment to unique, forward-thinking solutions in special-purpose structures. Every detail, from the curved framing to the polished finishes, is crafted for both function and visual impact."  ,
         link: "/projects/special-projects",
 
        },
        {
          id: 2,
          image: carousel1,
          title: "Built Brilliance",
          subtitle:
        "A showcase of modern architecture and clean design, this residential building project highlights minimalist elegance and functional layout. Featuring open spaces, high-quality finishes, and thoughtful detailing—from the natural wood flooring to the expansive glass elements—this project reflects our commitment to craftsmanship, innovation, and timeless aesthetics.",
          link: "/projects/buildings",
          },
        {
          id: 3,
          image: carousel2,
          title: " Urban Sophistication",
          subtitle:
            "An urban hotel showcases sleek, contemporary design paired with thoughtful landscaping—an oasis of comfort and class, tailored for both business and leisure travelers..",
            link: "/projects/hotels",

        },
        {
          id: 4,
          image:carousel4,
          title: "FTTx Fiber Optic Splice Closure",
          subtitle:
            "A high-performance fiber optic splice enclosure designed for critical network infrastructure. This unit ensures secure cable management and precise fiber splicing, protecting optical connections against environmental factors. Ideal for high-speed data networks, it supports long-term durability and efficient signal transmission across major infrastructure projects.",
          link: "/projects/infrastructure",

        }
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


import { Link, useLocation } from 'react-router-dom';
import logo from "../../src/assets/MECLOGO (1)_page-0001.jpg";
import '../../css/Navbar.css'
const Navbar = () => {
  const location = useLocation(); 

  // Function to check if the link is active
  const isActive = (path) => location.pathname === path ? "text-primary" : "text-dark";

  return (
    <>
<div
  className="container-fluid p-0 wow fadeIn"
  data-wow-delay="0.1s"
  style={{ backgroundColor: '#4472C4' }}
>
        <div className="row gx-0 d-none d-lg-flex">
          <div className="col-lg-7 px-5 text-start">
          <div className="navbar-contact d-inline-flex align-items-center py-3 me-3">
  <div className="navbar-contact-item d-flex align-items-center me-4">
    <i className="fa fa-phone-alt navbar-contact-icon me-2"></i>
    <a className="navbar-contact-link px-2" href="tel:+9611383870">
      +961 1 383 870
    </a>
    <span className="navbar-contact-separator text-white">/</span>
    <a className="navbar-contact-link px-2" href="tel:+9611383871">
      +961 1 383 871
    </a>
  </div>

  <div className="navbar-contact-item d-flex align-items-center">
    <i className="fa fa-envelope-open navbar-contact-icon me-2"></i>
    <a className="navbar-contact-link px-2" href="mailto:info@mecconsultant.com">
      info@mecconsultant.com
    </a>
  </div>
</div>


          </div>
          <div className="col-lg-5 px-5 text-end">
            {/* <div className="h-100 d-inline-flex align-items-center py-3 me-2">
              <Link className="text-white px-2" to="/terms">Terms</Link>
              <Link className="text-white px-2" to="/privacy">Privacy</Link>
            </div> */}
            <div className="h-100 d-inline-flex align-items-center">
              <a className="btn btn-sm-square btn-outline-body me-1" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="btn btn-sm-square btn-outline-body me-0" href="#">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
        <Link to="/" className="navbar-brand ms-4 ms-lg-0">
          <img className='logo-image' alt='logo' src={logo} />
        </Link>
        <button
          type="button"
          className="navbar-toggler me-4"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto p-4 p-lg-0">
            <Link to="/" className={`nav-item nav-link ${isActive("/")}`}>
              Home
            </Link>
            <Link to="/about-us" className={`nav-item nav-link ${isActive("/about-us")}`}>
              About
            </Link>
            <div className="nav-item dropdown">
              <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                Projects
              </a>
              <div className="dropdown-menu border-0 m-0">
                <Link to="/projects/buildings" className={`dropdown-item ${isActive("/buildings")}`}>
                  Buildings                
                  </Link>
                <Link to="/projects/hotels" className={`dropdown-item ${isActive("/hotels")}`}>
                Hotels
                </Link>
                <Link to="/projects/special-projects" className={`dropdown-item ${isActive("/special Projects")}`}>
                  Special Projects
                </Link>
                <Link to="/projects/infrastructure" className={`dropdown-item ${isActive("/infrastructure")}`}>
                  Infrastructure
                </Link>
               
              </div>
            </div>
            <Link to="/contact" className={`nav-item nav-link ${isActive("/contact")}`}>
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

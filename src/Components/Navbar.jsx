import { Link, useLocation } from 'react-router-dom';
import logo from "../../src/assets/MECLOGO (1)_page-0001.jpg";
import '../../css/Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname.includes(path) ? "text-primary" : "text-dark";

  return (
    <>
      {/* Top Bar */}
      <div className="container-fluid p-0 wow fadeIn" data-wow-delay="0.1s" style={{ backgroundColor: '#4472C4' }}>
        <div className="row gx-0 d-none d-lg-flex">
          <div className="col-lg-7 px-5 text-start">
            <div className="navbar-contact d-inline-flex align-items-center py-3 me-3">
              <div className="d-flex align-items-center me-4">
                <i className="fa fa-phone-alt me-2 text-white"></i>
                <a href="tel:+9611383870" className="text-white px-2">+961 1 383 870</a>
                <span className="text-white">/</span>
                <a href="tel:+9611383871" className="text-white px-2">+961 1 383 871</a>
              </div>
              <div className="d-flex align-items-center">
                <i className="fa fa-envelope-open me-2 text-white"></i>
                <a href="mailto:info@mecconsultant.com" className="text-white px-2">info@mecconsultant.com</a>
              </div>
            </div>
          </div>
          <div className="col-lg-5 px-5 text-end">
            {/* <div className="h-100 d-inline-flex align-items-center">
              <a className="btn btn-sm-square btn-outline-light me-1" href="#"><i className="fab fa-facebook-f"></i></a>
              <a className="btn btn-sm-square btn-outline-light me-0" href="#"><i className="fab fa-instagram"></i></a>
            </div> */}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
<nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top navbar-custom px-lg-5">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            <img
              src={logo}
              alt="logo"
              className="logo-image"
            />
          </Link>

          {/* Toggle Button */}
 <button
  className="navbar-toggler"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#navbarCollapse"
  aria-controls="navbarCollapse"
  aria-expanded="false"
  aria-label="Toggle navigation"
  style={{ border: "none", boxShadow: "none" }}
>
  <span className="navbar-toggler-icon"></span>
</button>


          {/* Collapsible Menu */}
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-lg-center text-center text-lg-start">
              <li className="nav-item">
                <Link to="/" className={`nav-link ${isActive("/")}`}>Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/about-us" className={`nav-link ${isActive("/about-us")}`}>About</Link>
              </li>
              <li className="nav-item dropdown">
                <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Projects</a>
                <ul className="dropdown-menu">
                  <li><Link to="/projects/buildings" className={`dropdown-item ${isActive("/buildings")}`}>Buildings</Link></li>
                  <li><Link to="/projects/hotels" className={`dropdown-item ${isActive("/hotels")}`}>Hotels</Link></li>
                  <li><Link to="/projects/special-projects" className={`dropdown-item ${isActive("/special-projects")}`}>Special Projects</Link></li>
                  <li><Link to="/projects/infrastructure" className={`dropdown-item ${isActive("/infrastructure")}`}>Infrastructure</Link></li>
                </ul>
              </li>
              <li className="nav-item">
                <Link to="/contact" className={`nav-link ${isActive("/contact")}`}>Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

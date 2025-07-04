import { Link, useLocation } from 'react-router-dom';
import logo from "../../src/assets/mec-logo-blue.png";
import '../../css/Navbar.css'
const Navbar = () => {
  const location = useLocation(); 

  // Function to check if the link is active
  const isActive = (path) => location.pathname === path ? "text-primary" : "text-dark";

  return (
    <>
      <div className="container-fluid bg-dark p-0 wow fadeIn" data-wow-delay="0.1s">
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
<nav className="navbar bg-white navbar-light sticky-top py-3 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
  <div className="container-fluid d-flex flex-wrap align-items-center justify-content-between">
    
    {/* Logo */}
    <Link to="/" className="navbar-brand d-flex align-items-center mb-2 mb-lg-0">
      <img src={logo} alt="logo" className="logo-image" style={{ height: '50px', objectFit: 'contain' }} />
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
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Nav Menu */}
    <div className="collapse navbar-collapse flex-grow-1" id="navbarCollapse">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-center">
        <li className="nav-item">
          <Link to="/" className={`nav-link ${isActive("/")}`}>Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/about-us" className={`nav-link ${isActive("/about-us")}`}>About</Link>
        </li>
        <li className="nav-item dropdown">
          <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
            Projects
          </a>
          <ul className="dropdown-menu">
            <li><Link to="/projects/buildings" className={`dropdown-item ${isActive("/buildings")}`}>Buildings</Link></li>
            <li><Link to="/projects/hotels" className={`dropdown-item ${isActive("/hotels")}`}>Hotels</Link></li>
            <li><Link to="/projects/special-projects" className={`dropdown-item ${isActive("/special Projects")}`}>Special Projects</Link></li>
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

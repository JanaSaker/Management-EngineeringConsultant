import { Link, useLocation } from 'react-router-dom';
import { useRef } from 'react';
import logo from "../../src/assets/MECLOGO (1)_page-0001.jpg";
import '../../css/Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const collapseRef = useRef();

  const isActive = (path) => location.pathname.includes(path) ? "text-primary" : "text-dark";

  // Collapse handler
  const handleNavLinkClick = () => {
    const collapseEl = collapseRef.current;
    if (collapseEl && collapseEl.classList.contains('show')) {
      // Bootstrap requires triggering collapse manually
      const bsCollapse = window.bootstrap.Collapse.getInstance(collapseEl);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    }
  };

  return (
    <>
      {/* Navbar Code ... */}
      <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top navbar-custom px-lg-5">
        <div className="container-fluid">
          <div className="navbar-row d-flex w-100 align-items-center justify-content-between flex-wrap">
            <div className="navbar-logo d-flex align-items-center">
              <Link to="/" className="navbar-brand w-100">
                <img src={logo} alt="logo" className="logo-image" />
              </Link>
            </div>

            <div className="navbar-links d-flex align-items-center justify-content-end">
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

              <div className="collapse navbar-collapse" id="navbarCollapse" ref={collapseRef}>
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-lg-center text-center text-lg-start">
                  <li className="nav-item">
                    <Link to="/" className={`nav-link ${isActive("/")}`} onClick={handleNavLinkClick}>Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/about-us" className={`nav-link ${isActive("/about-us")}`} onClick={handleNavLinkClick}>About</Link>
                  </li>
                  <li className="nav-item dropdown">
                    <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Projects</a>
                    <ul className="dropdown-menu">
                      <li><Link to="/projects/buildings" className={`dropdown-item ${isActive("/buildings")}`} onClick={handleNavLinkClick}>Buildings</Link></li>
                      <li><Link to="/projects/hotels" className={`dropdown-item ${isActive("/hotels")}`} onClick={handleNavLinkClick}>Hotels</Link></li>
                      <li><Link to="/projects/special-projects" className={`dropdown-item ${isActive("/special-projects")}`} onClick={handleNavLinkClick}>Special Projects</Link></li>
                      <li><Link to="/projects/infrastructure" className={`dropdown-item ${isActive("/infrastructure")}`} onClick={handleNavLinkClick}>Infrastructure</Link></li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link to="/contact" className={`nav-link ${isActive("/contact")}`} onClick={handleNavLinkClick}>Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

import "../../css/footer.css";
import in2infologo from"../../img/in2info-Logo.png"

const Footer = () => {
  return (
    <div className="container-fluid bg-dark text-light footer mt-5 pt-5 px-0 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          {/* Address Section */}
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4">Contact Information</h3>
            <div className="d-flex mb-3 align-items-center">
              <i className="fa fa-map-marker-alt text-light me-3"></i>
              <a
                className="btn-link text-white"
                href="https://www.google.com/maps?q=Sami+Solh+Avenue+%E2%80%93+Joseph+Chahine+Building+%E2%80%93+7th+Floor+%E2%80%93+Beirut+%E2%80%93+Lebanon"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "14px" }}
              >
                Sami Solh Avenue – Joseph Chahine Building – 7th Floor – Beirut, Lebanon
              </a>
            </div>
            <div className="d-flex mb-3 align-items-center">
              <i className="fa fa-phone-alt text-light me-3"></i>
              <div>
                <a className="btn-link text-white d-block" style={{ fontSize: "14px" }} href="tel:9611383870">+961 1 383870</a>
                <a className="btn-link text-white d-block" style={{ fontSize: "14px" }} href="tel:9611383871">+961 1 383871</a>
              </div>
            </div>
            <div className="d-flex mb-3 align-items-center">
              <i className="fa fa-envelope text-light me-3"></i>
              <a className="btn-link text-white" style={{ fontSize: "14px" }} href="mailto:info@mecconsultant.com">info@mecconsultant.com</a>
            </div>
            <div className="d-flex pt-2">
              {/* <a className="btn btn-square btn-outline-light me-2" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="btn btn-square btn-outline-light" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a> */}
            </div>
          </div>

{/* Projects Section */}
<div className="col-6 col-md-6 col-lg-3">
  <h3 className="text-light mb-4">Projects</h3>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/projects/buildings">Buildings</a>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/projects/hotels">Hotels</a>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/projects/special-projects">Special Projects</a>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/projects/infrastructure">Infrastructure</a>
</div>

{/* Quick Links Section */}
<div className="col-6 col-md-6 col-lg-3">
  <h3 className="text-light mb-4" >Quick Links</h3>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/">Home</a>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/about-us">About Us</a>
  <a className="btn btn-link text-white" style={{ fontSize: "14px" }} href="/contact">Contact Us</a>
</div>

        </div>
      </div>

      {/* Copyright Section */}
<div className="container-fluid copyright py-3">
  <div className="container">
    <div className="row">
      <div className="col-12 d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Left Side: Copyright */}
        <div className="text-center text-md-start mb-2 mb-md-0" style={{ fontSize: "13px" }}>
          &copy; 2025 <a href="#" className="no-hover-color">copyright MEC </a>- Management and Engineering Consultant s.a.r.l.
        </div>

        {/* Right Side: Site Manager */}
        <div className="text-center text-md-end" style={{ fontSize: "13px" }}>
          SITE<span className="manager-bold">MANAGER</span> V4.0
          <a href="http://www.in2info.com/" className="ms-1">
            <img src={in2infologo} style={{ height: "10px", width: "auto" }} alt="in2info logo" />
          </a>
        </div>

      </div>
    </div>
  </div>
</div>



    </div>
  );
};

export default Footer;

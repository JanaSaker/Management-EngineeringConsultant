import { useState } from "react";
import "../../css/ContactUsPage.css"; // Import the CSS file
import { Link } from "react-router-dom";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will get back to you soon.");
  };

  return (
<div className="contact-page">
<div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <h1 className="display-1 text-white animated slideInDown">Contact Us</h1>
        <nav aria-label="breadcrumb animated slideInDown">
          <ol className="breadcrumb text-uppercase mb-0">
            <li className="breadcrumb-item">
              <Link className="text-white" to="/">Home</Link>
            </li>
            <li className="breadcrumb-item text-primary active" aria-current="page">
              Contact
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="contact-centered-title">
    <div className="contact-title-1">CONTACT US</div>
    <div className="contact-title-2">If You Have Any Query, Please Feel Free Contact Us</div>
    </div>

    <div className="contact-container">
      <div className="contact-box-left">
        <div className="contact-sub-container">
            <div className="contact-img"><i className="fa fa-map-marker-alt text-primary text-white fa-2x"></i>
            </div>
            <div className="contact-box">
                <div className="contact-text">Address</div>
                <div className="contact-info">123 Street, New York, USA
</div>
            </div>
        </div>
        <div className="contact-sub-container">
        <div className="contact-img">

        <i className="fa fa-phone-alt fa-2x" style={{ color: '#ffffff' }}></i>
        </div>
            <div className="contact-box">
                <div className="contact-text">Call Us Now</div>
                <div className="contact-info">+012 345 6789</div>
            </div>
        </div>
        <div className="contact-sub-container">
        <div className="contact-img">
        <i className="fa fa-envelope-open text-white fa-2x"></i>

        </div>
            <div className="contact-box">
                <div className="contact-text">Mail Us Now

</div>
                <div className="contact-info">info@example.com
</div>
            </div>
        </div>
        </div>
      <div className="contact-box-right">
      <div className="contact-paragraph">Whether you're seeking expert guidance on engineering solutions, strategic project management, or technical consulting, we're ready to assist. Reach out to discuss how our experience and insights can support your goals and drive results. Fill out the form below and our team will get back to you shortly.</div>
      
           <div className="contact-personal">
        <div ><input className="contact-input-name" placeholder="Your Name"></input></div>
        <div><input
  className="contact-input-mail"
  placeholder="Your Email"
  name="email"
  value={formData.email}
  onChange={handleChange}
/></div>
      </div>
      <div className="contact-first"><input className="contact-input" placeholder="Subject"></input></div>
      <div className="contact-second">
  <textarea
    className="contact-input"
    id="contact-message"
    placeholder="Message"
    name="message"
    value={formData.message}
    onChange={handleChange}
  ></textarea>
</div>
      <div className="contact-third"><button className="contact-send-button">Send Message</button></div>


  </div>
  </div>
  </div>

  );
}

import { useState } from "react";
import "../../css/ContactUsPage.css";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify"; // Import Toastify
import "react-toastify/dist/ReactToastify.css"; // Import styles for Toastify

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false); // Loading state

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true); // Start loading state

    try {
      const response = await fetch('https://formspree.io/f/xrbqbvry', { // Replace with your Form ID
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Success toast
        toast.success("Message sent! We will get back to you soon.", {
          position: "top-right",
          autoClose: 5000, 
          hideProgressBar: false,
          closeOnClick: true, 
          pauseOnHover: true,
          draggable: true,
        
        });
      } else {
        toast.error("Oops! There was a problem sending your message.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Oops! There was a problem sending your message.");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="contact-page">
      {/* Toast Container (for all toasts) */}
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />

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
          {/* Left Box with Contact Info */}
          <div className="contact-sub-container">
            <div className="contact-img">
              <i className="fa fa-map-marker-alt text-primary text-white fa-2x"></i>
            </div>
            <div className="contact-box">
              <div className="contact-text">Address</div>
              <div className="contact-info">
                    <a
                    className="contact-links"
                    href="https://www.google.com/maps?q=Sami+Solh+Avenue+%E2%80%93+Joseph+Chahine+Building+%E2%80%93+7th+Floor+%E2%80%93+Beirut+%E2%80%93+Lebanon"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sami Solh Avenue – Joseph Chahine Building – 7th Floor – Beirut, Lebanon
                  </a></div>
            </div>
          </div>

          <div className="contact-sub-container">
            <div className="contact-img">
              <i className="fa fa-phone-alt fa-2x" style={{ color: '#ffffff' }}></i>
            </div>
            <div className="contact-box">
              <div className="contact-text">Call Us Now</div>
              <div className="contact-info">
                <a className="contact-links" href="tel:+9611383870">+961 1 383870</a><br/>
               <a  className="contact-links" href="tel:+9611383871">+961 1 383871</a>
                </div>

            </div>
          </div>

          <div className="contact-sub-container">
            <div className="contact-img">
              <i className="fa fa-envelope-open text-white fa-2x"></i>
            </div>
            <div className="contact-box">
              <div className="contact-text">Mail Us Now</div>
              <div className="contact-info" >
              <a  className="contact-links" href="mailto:info@mecconsultant.com">info@mecconsultant.com</a></div>
            </div>
          </div>
        </div>

        <div className="contact-box-right">
          <div className="contact-paragraph">
            Whether you are seeking expert guidance on engineering solutions, strategic project management,
            or technical consulting, we are ready to assist. Reach out to discuss how our experience and
            insights can support your goals and drive results. Fill out the form below and our team will
            get back to you shortly.
          </div>

          <form className="contact-input-boxes" onSubmit={handleSubmit}>
            <div className="contact-personal">
              <div>
                <input
                  className="contact-input-name"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <input
                  className="contact-input-mail"
                  placeholder="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-first">
              <input
                className="contact-input"
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-second">
              <textarea
                className="contact-input"
                id="contact-message"
                placeholder="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* Hidden anti-bot input */}
            <input type="text" name="_gotcha" style={{ display: "none" }} />

            <div className="contact-third">
              <button type="submit" className="contact-send-button" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
                {loading && <span className="loading-spinner"></span>} {/* Spinner added */}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

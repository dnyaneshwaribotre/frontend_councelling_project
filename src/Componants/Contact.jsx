import React from 'react';
import './Contact.css';


const Contact = () => {
  const contactInfo = [
  {
    icon: "bi bi-geo-alt-fill",
    title: "Address",
    text: "198 West 21th Street, Suite 721\nNew York, NY 10016",
  },
  {
    icon: "bi bi-telephone-fill",
    title: "Phone",
    text: "+1 235 2355 98",
  },
  {
    icon: "bi bi-envelope-fill",
    title: "Email",
    text: "info@yoursite.com",
  },
  {
    icon: "bi bi-globe-asia-australia",
    title: "Website",
    text: "yoursite.com",
  },
];

  return (
    <>
      <section className="first-section">
        <div className="image-container">
          <img src="/img10.jpg" alt="counselors" className="img-fluid" />
          <div className="overlay-text">
            <h5 className='text-dark'>HOME <i class="bi bi-chevron-right"></i>CONTACT US <i class="bi bi-chevron-right"></i></h5>
            <h1 className='text-dark fw-bold'>Contact Us</h1>
          </div>
        </div>
      </section>

<section className="second-section py-5">
  <div className="container">
    <div className="row text-center">
      {contactInfo.map((item, index) => (
        <div className="col-md-3" key={index}>
          <div className="info-box">
            {/* icon */}
            <i className={`${item.icon} text-success fs-2`}></i>

            {/* title */}
            <h5 className="mt-3 fw-bold text-success">{item.title}</h5>

            {/* text */}
            <p className="text-muted small mb-0" style={{ whiteSpace: "pre-line" }}>
              {item.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


<section className="third-section py-5">
  <div className="container">
    <div className="row align-items-center">
      
    
      <div className="col-md-6 mb-4">
        <div className="third-info text-center d-flex flex-column justify-content-center align-items-center p-4">
          <i className="bi bi-exclamation-circle display-3 text-danger mb-3"></i>
          <h2 className="fw-bold">Oops! Something went wrong.</h2>
          <p className="text-light">
            This page didn't load Google Maps correctly. <br />
            See the JavaScript console for technical details.
          </p>
        </div>
      </div>

    
      <div className="col-md-6 mb-4">
        <div className="third-inform shadow p-4 rounded bg-white">
          <h2 className="text-secondary mb-4">Contact Us</h2>
          <form className="form-info row g-3">
            
            <div className="col-md-6">
              <label className="form-label fw-bold text-success">FULL NAME</label>
              <input type="text" className="form-control" placeholder="John Doe" required />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold text-success">EMAIL ADDRESS</label>
              <input type="email" className="form-control" placeholder="john@gmail.com" required />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold text-success">SUBJECT</label>
              <input type="text" className="form-control" placeholder="Enter subject" required />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold text-success">MESSAGE</label>
              <textarea className="form-control" rows="4" placeholder="Type your message..." required></textarea>
            </div>

            <div className="col-12 text-end">
              <button type="submit" className="btn btn-success px-4">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </div>
</section>



    </>
  );
};

export default Contact;

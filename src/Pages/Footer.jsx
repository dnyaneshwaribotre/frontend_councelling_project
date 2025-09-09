import React from 'react'

const Footer = () => {
  return (
    <>
    <section className="eighth-section bg-dark text-white py-5">
  <div className="container">
    <div className="row gy-4">
      
  <div className="col-md-3">
  <h3 className="fw-bold mb-3 brand-title">Counselor</h3>
  <p className="text-light small">
    Far far away, behind the word mountains, far from the countries.
  </p>

  {/* Social Media Icons */}
  <div className="social-icons mt-3">
    <a href="#" className="me-3 text-white">
      <i className="fab fa-facebook-f"></i>
    </a>
    <a href="#" className="me-3 text-white">
      <i className="fab fa-twitter"></i>
    </a>
    <a href="#" className="text-white">
      <i className="fab fa-instagram"></i>
    </a>
  </div>
</div>


    
      <div className="col-md-2">
        <h5 className="fw-bold mb-3">Explore</h5>
        <ul className="footer-links list-unstyled">
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
          <li><a href="#">What We Do</a></li>
          <li><a href="#">Plans & Pricing</a></li>
        </ul>
      </div>

    
      <div className="col-md-2">
        <h5 className="fw-bold mb-3">Legal</h5>
        <ul className="footer-links list-unstyled">
          <li><a href="#">Join Us</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Privacy & Policy</a></li>
          <li><a href="#">Terms & Conditions</a></li>
        </ul>
      </div>

    
      <div className="col-md-2">
        <h5 className="fw-bold mb-3">Company</h5>
        <ul className="footer-links list-unstyled">
          <li><a href="#">About Us</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Contact</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>

      
      <div className="col-md-3">
        <h5 className="fw-bold mb-3">Have a Questions?</h5>
        <ul className="footer-contact list-unstyled ">
          <li><i className="fas fa-map-marker-alt me-2 text-light"></i>203 Fake St. Mountain <br/>   View, San Francisco,<br/> California USA</li>
          <li><i className="fas fa-phone me-2 text-light"></i> +2 392 3929 210</li>
          <li><i className="fas fa-envelope me-2 text-light"></i> info@yourdomain.com</li>
        </ul>
      </div>

    </div>
  </div>
</section>

<footer className="footer-section bg-black py-3">
  <div className="container">
    <hr className="border-secondary mb-3" />
    <div className="row">
      <div className="col text-center">
        <p className="text-muted small mb-0">
          © 2025 All rights reserved | This Template is Made with ❤️ by <a href="#" className="text-warning text-decoration-none">Colorlib.com</a>
        </p>
      </div>
    </div>
  </div>
</footer>


    </>
  )
}

export default Footer
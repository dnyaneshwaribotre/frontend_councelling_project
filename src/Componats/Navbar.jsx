import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <>
   <div className='container-fluid '>
     <div className=" top-bar d-flex justify-content-between align-items-center px-4 py-2">
        <div>
          <span className="me-4">📞 +00 1234 567</span>
          <span>✉️ youremail@email.com</span>
        </div>
        <div className="social-icons">
          <i className="bi bi-facebook me-3"></i>
          <i className="bi bi-twitter me-3"></i>
          <i className="bi bi-instagram me-3"></i>
          <i className="bi bi-dribbble"></i>
        </div>
      </div>

      {/* ===== Navbar ===== */}
      <nav className=" navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <a className="navbar-brand fw-bold" href="#">
          Counselor
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav fw-bold">
            <li className="nav-item">
              <a className="nav-link active text-success" href="#">
                Home
              </a>
            </li>
            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Counselor</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Pricing</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Blog</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
          </ul>
        </div>
      </nav>

   </div>
    
    </>
  )
}

export default Navbar

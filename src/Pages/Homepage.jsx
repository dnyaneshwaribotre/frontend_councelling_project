import React from 'react'
import "./HomePage.css";

const Homepage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="fw-bold display-5">
                Counseling For Your <br /> Better Life
              </h1>
              <p className="text-muted mb-4">
                A small river named Duden flows by their place and supplies it
                with the necessary regelialia.
              </p>
              <div>
                <button className="btn btn-success me-3">Contact us</button>
                <button className="btn btn-outline-secondary">Read more</button>
              </div>
            </div>
          </div>
        </div>
        {/* Play button */}
        <div className="play-btn">
          <span>▶</span>
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section py-5 text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="info-box p-4">
                <div className="icon mb-3 fs-1">📋</div>
                <h5 className="fw-bold">100% Confidential</h5>
                <p>
                  A small river named Duden flows by their place and supplies it with
                  the necessary regelialia.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="info-box p-4">
                <div className="icon mb-3 fs-1">👥</div>
                <h5 className="fw-bold">Qualified Team</h5>
                <p>
                  A small river named Duden flows by their place and supplies it with
                  the necessary regelialia.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="info-box p-4">
                <div className="icon mb-3 fs-1">☂️</div>
                <h5 className="fw-bold">Individual Approach</h5>
                <p>
                  A small river named Duden flows by their place and supplies it with
                  the necessary regelialia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services py-5">
        <div className="container text-center">
          <h5 className="text-success fw-bold text-uppercase">Our Services</h5>
          <h1 className="fw-bold mb-5">How It Works</h1>
          <div className="row g-4">
            
            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">📋</div>
                <h5 className="fw-bold">Step 1: Confidentiality</h5>
                <p className="text-muted">
                  We ensure 100% confidentiality in all counseling sessions, giving
                  you a safe and trusted environment.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">👥</div>
                <h5 className="fw-bold">Step 2: Professional Guidance</h5>
                <p className="text-muted">
                  Our qualified team helps you with professional strategies and
                  advice tailored to your needs.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">☂️</div>
                <h5 className="fw-bold">Step 3: Personal Approach</h5>
                <p className="text-muted">
                  We treat every individual uniquely and provide personal guidance
                  that truly works for you.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

     <section className="second-section py-5">
  <div className="container">
    <div className="row align-items-center">
      

      <div className="col-md-6 mb-4 mb-md-0">
        <img src='img2.jpeg'
          alt="Counseling" 
          className="img-fluid rounded shadow"
        />
      </div>

      
      <div className="col-md-6">
        <h6 className="text-success text-uppercase fw-bold">Welcome to Counselor</h6>
        <h2 className="fw-bold mb-4">
          Best Counseling Funding <br /> Network Worldwide.
        </h2>
        <p className="text-muted">
          A small river named Duden flows by their place and supplies it with
          the necessary regelialia. It is a paradisematic country, in which
          roasted parts of sentences fly into your mouth.
        </p>
        <p className="text-muted">
          On her way she met a copy. The copy warned the Little Blind Text, that
          where it came from it would have been rewritten a thousand times and
          everything that was left from its origin would be the word "and" and
          the Little Blind Text should turn around and return to its own, safe country.
        </p>

        
        <button className="btn btn-outline-success mt-3 d-flex align-items-center">
          <span className="me-2">▶</span> Watch Our Consultant Video
        </button>
      </div>
    </div>
  </div>
</section> 

    </>
  )
}

export default Homepage

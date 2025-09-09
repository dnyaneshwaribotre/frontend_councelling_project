import React from 'react'
import "./HomePage.css";
import AboutPage from './AboutPage';


const Homepage = () => {
  return (
    <>
  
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
        
        <div className="play-btn">
  <span 
    style={{cursor: "pointer"}} 
    onClick={() => window.open("/video1.mp4", "_blank")}
  >
    ▶
  </span>
</div>

      </section>

      <section className="info-section py-4 text-white">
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

      <section className="services py-5">
        <div className="container text-center">
          <h6 className="text-success fw-bold ">SERVICES</h6>
          <h1 className="fw-bold mb-5">How It Works</h1>
          <div className="row g-4">
            
            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">📋</div>
                
                <h5 className="fw-bold">Make Schedule</h5>
                <p className="text-muted">
                 A small river named Duden flows by their place and supplies it with the necessary regelialia.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">👥</div>
                <h5 className="fw-bold">Start Discussion</h5>
                <p className="text-muted">
              A small river named Duden flows by their place and supplies it with the necessary regelialia.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card p-4 h-100">
                <div className="icon mb-3">☂️</div>
                <h5 className="fw-bold">Enjoy Plan</h5>
                <p className="text-muted">
              A small river named Duden flows by their place and supplies it with the necessary regelialia.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    <section className="second-section py-5">
  <div className="container">
    <div className="row g-0 align-items-center">
      <div className="col-md-6">
        <img src="/img3.jpg"  alt="Counseling" className="img-fluid w-100 h-100 rounded-start shadow-lg"/>
      </div>
      <div className="col-md-6 p-5 bg-white">
        <h6 className="text-success text-uppercase fw-bold mb-3">
          Welcome to Counselor
        </h6>
        <h2 className="fw-bold mb-4">
          Best Counseling Funding <br /> Network Worldwide.
        </h2>
        <p className="text-muted mb-3">
          A small river named Duden flows by their place and supplies it with
          the necessary regelialia. It is a paradisematic country, in which
          roasted parts of sentences fly into your mouth.
        </p>
        <p className="text-muted">
          On her way she met a copy. The copy warned the Little Blind Text,
          that where it came from it would have been rewritten a thousand times
          and everything that was left from its origin would be the word "and"
          and the Little Blind Text should turn around and return to its own,
          safe country.
        </p>

        {/* <button className="btn btn-outline-success mt-4 d-flex align-items-center">
          <span className="me-2">▶</span> Watch Our Consultant Video
        </button>
         */}
         <button className="btn btn-outline-success d-flex align-items-center mt-4">
  <span 
    style={{cursor: "pointer"}} 
    onClick={() => window.open("/video1.mp4", "_blank")}
  >
    ▶ 
  </span>Watch Our Consultant Video
</button>
      </div>
    </div>
  </div>
</section>

<section className="third-section py-5">
  <div className="container">
    <div className="text-center mb-5">
      <h6 className="text-success fw-bold text-uppercase">Our Services</h6>
      <h1 className="fw-bold">We Can Help You With This Situation</h1>
    </div>
    <div className="row align-items-start">
      <div className="col-md-4">
        <ul className="service-list">
          <li>Relation Problem</li>
          <li>Couples Counseling</li>
          <li>Depression Treatment</li>
          <li>Family Problem</li>
          <li>Personal Problem</li>
          <li>Business Problem</li>
        </ul>
      </div>

      <div className="col-md-8">
        <div className="service-content card border-0 shadow-lg p-4">
          <img
            src="/img4.jpg"
            alt="Counseling"
            className="img-fluid rounded mb-4"
          />
          <h3 className="fw-bold mb-3 text-success">Relation Problem</h3>
          <p className="text-muted">
            Far far away, behind the word mountains, far from the countries 
            Vokalia and Consonantia, there live the blind texts. Separated 
            they live in Bookmarksgrove right at the coast of the Semantics, 
            a large language ocean.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<AboutPage/>


<section className="seventh-section">
  <div className="container text-center py-5">
    <h6 className="fw-bold text-success">BLOG</h6>
    <h1 className="fw-bold">Recent Blog</h1>
    <div className="row">  
      <div className="col-md-4">
        <div className="seventh-service position-relative">
          <img src="/img7.jpg" alt="Counseling" className="img-fluid rounded mb-4" />
          <div className="date-circle">
            <h4 className="mb-0 text-success">18</h4>
            <small className="text-uppercase fw-bold">April</small>
            <p className="mb-0 text-muted small">2020</p>
          </div>
          <h5 className="fw-bold mb-2">Social Media Risk To Mental Health</h5>
          <p className="text-muted">
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
        </div>
      </div>
      <div className="col-md-4">
        <div className="seventh-service position-relative">
          <img src="/img8.jpg" alt="Counseling" className="img-fluid rounded mb-4" />
          <div className="date-circle">
            <h4 className="mb-0 text-success">18</h4>
            <small className="text-uppercase fw-bold">April</small>
            <p className="mb-0 text-muted small">2020</p>
          </div>
          <div className=''>
            <h5 className="fw-bold mb-2">Social Media Risk To Mental Health</h5>
          <p className="text-muted">
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="seventh-service position-relative">
          <img src="/img9.jpg" alt="Counseling" className="img-fluid rounded mb-4" />
          <div className="date-circle">
            <h4 className="mb-0 text-success">18</h4>
            <small className="text-uppercase fw-bold">April</small>
            <p className="mb-0 text-muted small">2020</p>
          </div>
          <h5 className="fw-bold mb-2">Social Media Risk To Mental Health</h5>
          <p className="text-muted">
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>









    </>
  )
}

export default Homepage

import React from 'react'
import Footer from './Footer'


const AboutPage = () => {
  return (
    <>
    <section className="fourth-section py-5">
  <div className="container text-center">
    <h6 className="text-uppercase text-success fw-bold">Testimonial</h6>
    <h1 className="fw-bold mb-5">Happy Clients</h1>
    <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className="row justify-content-center">
            
            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client1.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">Roger Scott</h5>
                    <small className="text-muted">Marketing Manager</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client2.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">John Doe</h5>
                    <small className="text-muted">Project Manager</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client3.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">Jane Smith</h5>
                    <small className="text-muted">HR Head</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="row justify-content-center">
            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client1.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">Emily Clark</h5>
                    <small className="text-muted">CEO</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client2.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">Michael Lee</h5>
                    <small className="text-muted">Entrepreneur</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="testimonial-card p-3 shadow-lg">
                <p className="mb-4">
                  <i className="fas fa-quote-left text-success me-2"></i>
                  Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                  there live the blind texts.
                </p>
                <div className="d-flex align-items-center">
                  <img src="/client3.jpg" alt="Client" className="rounded-circle me-3" width="70" height="70"/>
                  <div>
                    <h5 className="fw-bold mb-0">Sophia Brown</h5>
                    <small className="text-muted">Designer</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

       

      </div>

    
      <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>

    
      <div className="carousel-indicators mt-4">
        <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="2"></button>
      </div>
    </div>
  </div>
</section>


<section className="sixth-section py-5 mt-5">
  <div className="container">
    <div className="row">
      <div className="col-lg-6">
        <div className="form-box p-4 text-white">
          <h3 className="fw-bold mb-4 ">
            Send a Message & Get in touch!
          </h3>
          <form>
            <div className="row mb-3">
              <div className="col-md-6 mb-3 mb-md-0">
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="col-md-6">
                <input type="email" className="form-control"  placeholder="Email"/>
              </div>
            </div>
            <div className="mb-3">
              <select className="form-select">
                <option>Services</option>
                <option>Relation Problem</option>
                <option>Couple Counselling</option>
                <option>Depression Treatment</option>
                <option>Family Problem</option>
                <option>Personal Problem</option>
                <option>Business Problem</option>
              </select>
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows="5" placeholder="Message" ></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="btn btn-success w-100">
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  )
}

export default AboutPage
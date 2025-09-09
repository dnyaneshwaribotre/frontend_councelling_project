import React from 'react'

const Counselor = () => {
  return (
    <>
    <section className="fifth-section py-5">
  <div className="container text-center">
    <h6 className="fw-bold text-success text-uppercase">Price and Plans</h6>
    <h1 className="fw-bold mb-5">Affordable Packages</h1>

  
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card pricing-card shadow-lg border-0 h-100">
          <div className="card-body">
            <h2 className="fw-bold text-success"><sup className='text-secondary'>$ </sup>49 <sub className="text-muted">/mo</sub></h2>
            <h5 className='fw-bold'>For Adults</h5>
            <hr />
            <ul className="list-unstyled mb-4">
              <li>✔ Individual Counseling</li>
              <li>✔ Couples Therapy</li>
              <li>✔ Family Therapy</li>
            </ul>
            <button className="btn btn-success w-100">Get Started</button>
          </div>
        </div>
      </div>

      
      
 <div className="col-md-4">
        <div className="card pricing-card shadow-lg border-0 h-100">
          <div className="card-body">
            <h2 className="fw-bold text-success"><sup className='text-secondary'>$ </sup>79 <sub className="text-muted">/mo</sub></h2>
            <h5 className='fw-bold'>For Children</h5>
            <hr />
            <ul className="list-unstyled mb-4">
              <li>✔ Counseling for Children</li>
              <li>✔ Behavioral Management</li>
              <li>✔ Educational Counseling</li>
            </ul>
            <button className="btn btn-success w-100">Get Started</button>
          </div>
        </div>
      </div>
      
      {/* Plan 3 */}
      <div className="col-md-4">
        <div className="card pricing-card shadow-lg border-0 h-100">
          <div className="card-body">
            <h2 className="fw-bold text-success"><sup className='text-secondary'>$</sup> 109 <sub className="text-muted">/mo</sub></h2>
             <h5 className='fw-bold'>For Business</h5>
            <hr />
            <ul className="list-unstyled mb-4">
              <li>✔ Consultany Services</li>
              <li>✔ Employee Counseling</li>
              <li>✔ Psychological Assessment</li>
            </ul>
            <button className="btn btn-success w-100">Get Started</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>



    
    
    
    </>
  )
}

export default Counselor
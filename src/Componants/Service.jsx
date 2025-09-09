import React from 'react'

const Service = () => {
  return (
    <>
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
    </>
  )
}

export default Service
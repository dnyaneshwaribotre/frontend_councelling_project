import React, { useState } from "react";
import axios from "axios";
import Footer from "./Footer";

const AboutPage = () => {

  // ✅ Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  // ✅ Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/messages", formData);
      alert("Message sent successfully ✅");

      // Clear form
      setFormData({
        name: "",
        email: "",
        service: "",
        message: ""
      });

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to send message ❌");
    }
  };

  return (
    <>
      {/* ================= Testimonials Section ================= */}
      <section className="fourth-section py-5">
        <div className="container text-center">
          <h6 className="text-uppercase text-success fw-bold">Testimonial</h6>
          <h1 className="fw-bold mb-5">Happy Clients</h1>

          <div
            id="testimonialCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">

              <div className="carousel-item active">
                <div className="row justify-content-center">

                  <div className="col-md-4">
                    <div className="testimonial-card p-3 shadow-lg">
                      <p className="mb-4">
                        <i className="fas fa-quote-left text-success me-2"></i>
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          src="/client1.jpg"
                          alt="Client"
                          className="rounded-circle me-3"
                          width="70"
                          height="70"
                        />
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
                        Far far away, behind the word mountains.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          src="/client2.jpg"
                          alt="Client"
                          className="rounded-circle me-3"
                          width="70"
                          height="70"
                        />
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
                        Far far away, behind the word mountains.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          src="/client3.jpg"
                          alt="Client"
                          className="rounded-circle me-3"
                          width="70"
                          height="70"
                        />
                        <div>
                          <h5 className="fw-bold mb-0">Jane Smith</h5>
                          <small className="text-muted">HR Head</small>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </section>

      {/* ================= Contact Form Section ================= */}
      <section className="sixth-section py-5 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="form-box p-4 text-white">
                <h3 className="fw-bold mb-4">
                  Send a Message & Get in touch!
                </h3>

                <form onSubmit={handleSubmit}>
                  <div className="row mb-3">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <select
                      name="service"
                      className="form-select"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Service</option>
                      <option>Relation Problem</option>
                      <option>Couple Counselling</option>
                      <option>Depression Treatment</option>
                      <option>Family Problem</option>
                      <option>Personal Problem</option>
                      <option>Business Problem</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="text-center">
                    <button type="submit" className="btn btn-success w-100">
                      Send Message
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutPage;
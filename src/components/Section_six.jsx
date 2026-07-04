import React from "react";
import "../css/Section_six.css";

const Section_six = () => {
  return (
    <section className="head7">

      {/* Left Side Image */}
      <div className="image">
        <img src="/hos.jpg" alt="Hospital" />
      </div>

      {/* Right Side Form */}
      <div className="content">

        <h3>Appointment</h3>

        <h2>Book an Appointment</h2>

        <form>

          <div className="flex-form">

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                placeholder="Email"
              />
            </div>

            <div className="form-group">
              <label>Your Phone Number</label>
              <input
                type="tel"
                placeholder="Phone Number"
              />
            </div>

          </div>

          <div className="select">

            <div>
              <label>Select Doctor</label>

              <select>
                <option>Select Doctor</option>
                <option>Dr. Bilal Mushtaq</option>
                <option>Dr. Nadeem Raza</option>
                <option>Dr. Ayesha Tahir</option>
              </select>
            </div>

            <div>
              <label>I Would Like To</label>

              <select>
                <option>New Patient Appointment</option>
                <option>Routine Checkup</option>
                <option>Comprehensive Health Exam</option>
              </select>
            </div>

          </div>
          <div className="btn">
            <button type="submit">
             Get Online Consultaion
            </button>
          </div>

        </form>

      </div>

    </section>
  );
};

export default Section_six;
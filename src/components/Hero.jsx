import React from "react";
import "../css/Hero.css";


const Hero = () => {
  const images = [
    "/one.jpg",
    "/two.jpg",
    "/tthree.jpg",
    "/four.jpg",
  ];

  return (
    <section className="hero">
      <div className="heading">
        <h1>Central Hospital GRW</h1>
      </div>

      <div className="images">
        <img src="/hospital.jpg" alt="Hospital" />
      </div>

      <div className="box-main">

        {/* Card 1 */}
        <div className="box patient-card">
          <div className="img-main">
            {images.map((img, index) => (
              <img key={index} src={img} alt="patient" />
            ))}
          </div>

          <div className="contents">
            <li>100K+</li>
            <li>Patients</li>
            <li>Recover</li>
          </div>
        </div>

        <div className="box info-card">
          <p>
            Experience your health at Central Hospital, Gujranwala, when you
            are in pain. Talk to renowned specialists to get the best opinions
            and excellent treatment.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
import React from "react";
import "../css/Section.css";
import MedicalLifeRingIcon from "./MedicalLifeRingIcon";
import SupportHeadsetIcon from "./SupportHeadsetIcon";

const Section = () => {
  return (
    <section className="head1">
      <div className="support">
        <div className="icon">
          <MedicalLifeRingIcon size={90} />
        </div>

        <div className="contentr text">
          <h2>Emergency Services</h2>
          <p>
            In a health crisis, time is crucial. Our 24/7 emergency department,
            staffed with specialist doctors and advanced technology, ensures
            prompt and expert care for urgent medical needs.
          </p>
        </div>
      </div>

      <div className="support">
        <div className="icon">
           <SupportHeadsetIcon size={90} />
        </div>

        <div className="contentr">
          <h2>24/7 Full Support</h2>
          <p>
            Count on our 24/7 support for immediate assistance. Your
            well-being is our priority around the clock.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Section;
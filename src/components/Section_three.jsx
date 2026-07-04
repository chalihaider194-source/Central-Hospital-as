import React from 'react';
import "../css/Section_three.css";
const Section_three = () => {
        const logos = [
  "/jub.jpg",
  "/img.png",
  "/alfa.png",
  "/heal.jpg"
];
  return (
   <section className="head4">
    <h2>Insurance Panels</h2>
<div className="logo-main">
  {logos.map((logo, index) => (
    <div className="logo" key={index}>
      <img src={logo} alt={`Insurance ${index + 1}`} />
    </div>
  ))}
</div>
   </section>
  );
}

export default Section_three;

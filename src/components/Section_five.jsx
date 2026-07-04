import React from 'react';
import "../css/Section_five.css";
import {
  Headset,
  PhoneCall,
  PhoneForwarded,
  BadgePlus,
} from "lucide-react";
const Section_five = () => {
  return (
   <section className="head6">
    <div className="health">
    <h1>Health & Wellness</h1>
    <p>We are committed to serving our community with integrity, excellence, and a patient-centric approach. Central Hospital Gujranwala is honored to be a part of your healthcare journey, providing reliable and compassionate care when you need it most.</p>
    <div className="service">
        <div className="uan">
       <div className="icon">
        <PhoneCall size={20} color='#F1F9F8' />
       </div>
       <div className="div">
        <h4>UAN</h4>
        <h5>+92311222643</h5>
       </div>
          
        </div>
        <div className="uan">
         <div className="icon">
             <Headset size={20} color='#F1F9F8'/>
         </div>
         <div className="div">
           <h4>Landline</h4>
        <h5>+92-55-4277072-74</h5>
         </div>
        </div>
    </div>
    </div>
    <div className="wealth">
    <img src="/family.jpg" alt="" />
    </div>
   </section>
  );
}

export default Section_five;

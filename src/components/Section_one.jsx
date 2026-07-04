import React from 'react';
import { BadgeCheck } from "lucide-react";
import "../css/Section_one.css";
const Section_one = () => {
  return (
    <>
    <section className="head2">
        <div className="image">
            <img src="/doctor.jpg" alt="image doctor" />
            <div className="surgical">
                <BadgeCheck size={25} color='#0087C0'/>
                <h2>Surgical Service</h2>
            </div>
        </div>
        <div className="image contenti">
            <h3>Our Vision</h3>
            <p>Commenced in 2016. Over this brief period of time, Central Hospital, Gujranwala experienced a beautiful journey of successful achievements. Our vision : we aim to provide quality health services in every specialty, keeping in mind your convenience and high level of satisfaction.</p>
        </div>
    </section>
    <hr />
    </>
  );
}

export default Section_one;

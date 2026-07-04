import React from "react";
import "../css/Section_two.css";

const Cards = ({ data }) => {
  return (
    <div className="cards-main">
      {data.map((item, index) => (
        <div className="card" key={index}>
          <div className="circle">
            {item.icon}
          </div>

          <h3>{item.heading}</h3>
        </div>
      ))}
    </div>
  );
};

export default Cards;
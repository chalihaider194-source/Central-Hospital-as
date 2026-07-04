import React from "react";

const MedicalLifeRingIcon = ({ size = 70 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Yellow Loops */}
      <circle cx="15" cy="15" r="10" stroke="#F4B400" strokeWidth="4" fill="none"/>
      <circle cx="85" cy="15" r="10" stroke="#F4B400" strokeWidth="4" fill="none"/>
      <circle cx="15" cy="85" r="10" stroke="#F4B400" strokeWidth="4" fill="none"/>
      <circle cx="85" cy="85" r="10" stroke="#F4B400" strokeWidth="4" fill="none"/>

      {/* Outer Ring */}
      <circle cx="50" cy="50" r="38" fill="#E8EDF7"/>

      {/* Red Parts */}
      <path
        d="M23 29 A38 38 0 0 0 23 71 L36 58 A20 20 0 0 1 36 42 Z"
        fill="#D94C43"
      />

      <path
        d="M77 29 A38 38 0 0 1 77 71 L64 58 A20 20 0 0 0 64 42 Z"
        fill="#D94C43"
      />

      {/* Center */}
      <circle cx="50" cy="50" r="22" fill="white"/>

      {/* Medical Cross */}
      <rect x="46" y="35" width="8" height="30" rx="2" fill="#D94C43"/>
      <rect x="35" y="46" width="30" height="8" rx="2" fill="#D94C43"/>
    </svg>
  );
};

export default MedicalLifeRingIcon;
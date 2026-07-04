import React from "react";

const SupportHeadsetIcon = ({ size = 90 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      {/* Headset */}
      <path
        d="M22 45C22 28 35 16 50 16C65 16 78 28 78 45"
        stroke="#0A3D62"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Left Earpad */}
      <rect
        x="18"
        y="44"
        width="10"
        height="22"
        rx="5"
        fill="#0A3D62"
      />

      {/* Right Earpad */}
      <rect
        x="72"
        y="44"
        width="10"
        height="22"
        rx="5"
        fill="#0A3D62"
      />

      {/* Face */}
      <circle
        cx="50"
        cy="48"
        r="18"
        fill="#EAF6FB"
        stroke="#0A3D62"
        strokeWidth="2"
      />

      {/* Hair */}
      <path
        d="M35 42C35 34 42 30 50 30C58 30 65 34 65 42"
        fill="#0A3D62"
      />

      {/* Eyes */}
      <circle cx="44" cy="48" r="2" fill="#0A3D62" />
      <circle cx="56" cy="48" r="2" fill="#0A3D62" />

      {/* Smile */}
      <path
        d="M44 57C47 60 53 60 56 57"
        stroke="#0A3D62"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Neck */}
      <path
        d="M45 66H55"
        stroke="#0A3D62"
        strokeWidth="2"
      />

      {/* Shoulders */}
      <path
        d="M35 82C37 74 44 70 50 70C56 70 63 74 65 82"
        fill="#EAF6FB"
        stroke="#0A3D62"
        strokeWidth="2"
      />

      {/* Microphone */}
      <path
        d="M73 58C73 70 64 76 57 76"
        stroke="#0A3D62"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <circle
        cx="55"
        cy="76"
        r="3"
        fill="#F4B400"
      />
    </svg>
  );
};

export default SupportHeadsetIcon;
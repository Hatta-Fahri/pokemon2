// src/components/Background.tsx
import React from "react";
import bg from "../assets/bg.png"; // pastikan file bg.png ada di folder assets

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background image */}
      <img
        src={bg}
        alt="Background"
        className="h-full w-full object-cover"
      />

      {/* Left ellipse (ungu) */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full blur-3xl opacity-50"
        style={{
          width: "350px",
          height: "400px",
          backgroundColor: "#6523B6",
        }}
      />

      {/* Right ellipse (oranye) */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full blur-3xl opacity-50"
        style={{
          width: "350px",
          height: "400px",
          backgroundColor: "#FB7823",
        }}
      />
    </div>
  );
}

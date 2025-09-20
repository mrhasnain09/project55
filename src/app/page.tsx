"use client";
import React from "react";

const RobotsPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-r from-gray-900 to-blue-900 text-white px-6">
      
      {/* Robots Text */}
      <h1 className="text-5xl font-extrabold mb-6 text-center">
        The World of Robots
      </h1>
      <p className="text-lg text-gray-200 max-w-2xl text-center mb-10">
        Robots are the future of technology.  
        They help us in industries, healthcare, space, and daily life.
      </p>

      {/* Robot Picture */}
      <div className="w-72 h-72">
        <img
          src="combo.jpg"
          alt="Robot"
          className="w-full h-full object-cover rounded-xl shadow-2xl border-4 border-white"
        />
      </div>
    </main>
  );
};

export default RobotsPage;

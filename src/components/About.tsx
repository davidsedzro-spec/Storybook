// src/components/About.tsx
import React from "react";
import Card, { cardData } from "./Card";

export const About = () => {
  return (
    <section className="flex flex-col items-center ">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-[#0f0233] font-bold text-2xl">About Us</h1>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        </p>
      </div>

      {/* Cards Section */}
      <div className="flex justify-evenly gap-4 flex-wrap  ">
        {cardData.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </section>
  );
};

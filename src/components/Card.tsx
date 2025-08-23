// src/components/Card.tsx
import React from "react";

export type CardProps = {
  title: string;
  content: string;
  button?: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ title, content, button }) => {
  return (
    <div className="p-6 border rounded-xl shadow-md max-w-sm">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-4">{content}</p>
      {button && <div>{button}</div>}
    </div>
  );
};

// Array of card data
export const cardData: CardProps[] = [
  {
    title: "Frontend",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur deleniti labore, quia aperiam cum.",
    button: (
      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Learn More
      </button>
    ),
  },
  {
    title: "Backend",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur deleniti labore, quia aperiam cum.",
    button: (
      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Explore
      </button>
    ),
  },
  {
    title: "Full Stack",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod consectetur deleniti labore, quia aperiam cum.",
    button: (
      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Get Started
      </button>
    ),
  },
];

export default Card;

"use client";

import { useState } from "react";

const items = [
  {
    id: 1,
    label: "Built-in previews",
    title: "Integrated Experience",
    content: "Lorem ipsum dolor sit amet.",
  },
  {
    id: 2,
    label: "Element Inspector",
    title: "Click to Inspect",
    content: "Lorem ipsum dolor sit amet.",
  },
  {
    id: 3,
    label: "Network Inspector",

    title: "Inspect Network Requests",
    content: "Lorem ipsum dolor sit amet.",
  },
  {
    id: 4,
    label: "React Scan",
    title: "Outline Renders",
    content: "Lorem ipsum dolor sit amet.",
  },
];

export default function Home() {
  const [currentItemId, setCurrentItemId] = useState(0);

  const handleItemClick = (id: number) => {
    setCurrentItemId(id);
  };

  console.log("Current Item ID:", currentItemId);

  return (
    <div className="font-sans flex-1 flex min-h-screen items-center justify-center flex-col">
      {items.map((item) => (
        <div
          key={item.id}
          className="w-96"
          onClick={() => handleItemClick(item.id)}
        >
          {currentItemId === item.id ? (
            <div className="my-4">
              <p className="uppercase">{item.label}</p>
              <h2 className="font-bold my-2 text-xl">{item.title}</h2>
              <p className="text-gray-600 mb-5">{item.content}</p>
            </div>
          ) : (
            <div>
              <h2 className="font-bold my-2 text-xl">{item.title}</h2>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

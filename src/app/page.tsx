"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";

const items = [
  {
    id: 1,
    label: "Built-in previews",
    title: "Integrated Experience",
    content:
      "See the preview of your application right where you need it the most – close to your codebase. \nRadon IDE runs IOS Simulator and Android emulator directly in your Visual Studio Code and Cursor project.",
  },
  {
    id: 2,
    label: "Element Inspector",
    title: "Click to Inspect",
    content:
      "Jump directly from preview to a file where your React Native component is defined. It can't really get simpler than that.",
  },
  {
    id: 3,
    label: "Network Inspector",
    title: "Inspect Network Requests",
    content:
      "Use the built-in network panel to inspect your application network activity right in the editor.",
  },
  {
    id: 4,
    label: "React Scan",
    title: "Outline Renders",
    content:
      'Radon IDE integrates with react-scan and enables a subset of its functionality. For now, only the visualization of React renders is integrated. You can enable this option by selecting "Outline Renders" from the Dev Tools menu. Once enabled, the IDE will visualize React renders happening within the app.',
  },
];

export default function Home() {
  const [currentItemId, setCurrentItemId] = useState(1);

  const handleItemClick = (id: number) => {
    setCurrentItemId(id);
  };

  return (
    <div className="font-sans flex-1 flex min-h-screen items-center justify-center flex-col">
      <LayoutGroup>
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            className="border border-gray-200 w-96 p-4 bg-gray-50"
            onClick={() => handleItemClick(item.id)}
          >
            {currentItemId === item.id ? (
              <motion.div key={`${item.id}-shown`} layout>
                <motion.p
                  className="uppercase"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {item.label}
                </motion.p>
                <h2 className="font-bold my-2 text-xl">{item.title}</h2>
                <motion.p
                  className="text-gray-600"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {item.content}
                </motion.p>
              </motion.div>
            ) : (
              <motion.div key={`${item.id}-hidden`} layout>
                <h2 className="font-bold my-2 text-xl">{item.title}</h2>
              </motion.div>
            )}
          </motion.div>
        ))}
      </LayoutGroup>
    </div>
  );
}

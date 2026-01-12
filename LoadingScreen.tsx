
import React, { useState, useEffect } from 'react';

const messages = [
  "Analyzing your fashion sketches...",
  "Drafting bill of materials...",
  "Defining construction details...",
  "Creating size specifications...",
  "Applying design logic...",
  "Finalizing your tech pack...",
];

export const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-dashed border-white rounded-full animate-spin"></div>
      <p className="text-white text-lg mt-6 font-medium text-center px-4 transition-opacity duration-500">
        {messages[messageIndex]}
      </p>
    </div>
  );
};

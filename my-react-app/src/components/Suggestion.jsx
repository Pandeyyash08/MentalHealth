import React, { useState } from 'react';

const Suggestion = () => {
  // 1. Keep the data outside the component or in a constant to prevent recreation
  const tips = [
    "Try a 5-minute guided meditation.",
    "Write down three things you're gratitude for.",
    "Take a short walk without your phone.",
    "Drink a glass of water and stretch.",
    "Practice a deep breathing exercise for 2 minutes."
  ];

  // 2. Use a Lazy Initializer (a function inside useState)
  // This runs EXACTLY ONCE when the component is first created.
  const [randomTip] = useState(() => {
    const index = Math.floor(Math.random() * tips.length);
    return tips[index];
  });

  return (
    <div className="bg-teal-50 border border-teal-100 p-6 rounded-[2rem] shadow-sm">
      <h4 className="text-teal-900 font-bold mb-2 flex items-center gap-2">
        <span role="img" aria-label="lightbulb">💡</span> Daily Suggestion
      </h4>
      <p className="text-teal-700 text-sm italic leading-relaxed">
        "{randomTip}"
      </p>
    </div>
  );
};

export default Suggestion;
import React, { useState } from 'react';

const moods = [
  { id: 'happy', emoji: '😊', label: 'Happy', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'calm', emoji: '😌', label: 'Calm', color: 'bg-teal-100 text-teal-700' },
  { id: 'stressed', emoji: '😰', label: 'Stressed', color: 'bg-orange-100 text-orange-700' },
  { id: 'sad', emoji: '😔', label: 'Sad', color: 'bg-blue-100 text-blue-700' },
];

const MoodSelector = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (mood) => {
    setSelected(mood.id);
    if (onSelect) onSelect(mood);
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
      {moods.map((mood) => (
        <button
          key={mood.id}
          type="button"
          onClick={() => handleSelect(mood)}
          className={`flex flex-col items-center p-4 rounded-2xl transition-all duration-300 border-2 ${
            selected === mood.id 
              ? `${mood.color} border-current scale-105 shadow-md` 
              : 'bg-white border-transparent hover:border-teal-100 hover:shadow-sm'
          }`}
        >
          <span className="text-3xl mb-2">{mood.emoji}</span>
          <span className="text-sm font-semibold">{mood.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
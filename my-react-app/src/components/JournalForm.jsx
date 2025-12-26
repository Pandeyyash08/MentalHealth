import React, { useState } from "react";
// Ensure the path matches your 'Utils' folder casing exactly
import { saveEntry } from '../Utils/storage'; 

const JournalForm = ({ onSaveSuccess }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    // 1. Save the actual text to localStorage
    saveEntry(text); 
    
    // 2. Clear the input box
    setText("");     
    
    // 3. Trigger the refresh function in Home.jsx
    if (onSaveSuccess) onSaveSuccess(); 
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        className="w-full p-4 bg-teal-50/30 rounded-2xl border-none focus:ring-2 focus:ring-teal-200 outline-none text-gray-700 resize-none"
        rows="5"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What is on your mind today?"
      />
      <button 
        type="submit" 
        className="w-full bg-teal-700 text-white font-bold py-3 rounded-2xl hover:bg-teal-800 transition shadow-lg shadow-teal-700/20"
      >
        Save Reflection
      </button>
    </form>
  );
};

export default JournalForm;
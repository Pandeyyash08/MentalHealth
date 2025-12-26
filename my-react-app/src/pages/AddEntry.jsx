import React from 'react';
import { useNavigate } from 'react-router-dom';
import JournalForm from '../components/JournalForm';

const AddEntry = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white p-10 rounded-[2.5rem] shadow-2xl border border-teal-50">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-teal-900">New Reflection</h2>
          <button 
            onClick={() => navigate('/')} 
            className="text-gray-400 hover:text-teal-600 font-medium transition"
          >
            Cancel
          </button>
        </div>
        
        <JournalForm onSaveSuccess={() => navigate('/')} />
        
        <p className="mt-8 text-center text-sm text-teal-600 italic">
          "Your thoughts are safe here. Take all the time you need."
        </p>
      </div>
    </div>
  );
};

export default AddEntry;
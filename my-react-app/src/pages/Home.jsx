import React, { useState, useEffect } from 'react';
import { getAllEntries } from '../utils/storage'; 
import JournalForm from '../components/JournalForm';

const Home = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Function to fetch data from MySQL via the storage utility
  const fetchEntries = async () => {
    try {
      setLoading(true);
      const data = await getAllEntries(); 
      // Ensure we always set an array, even if the backend fails
      setEntries(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch entries:", error);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  // 2. Load data automatically when the page opens
  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <main className="max-w-7xl mx-auto p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Input Form */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-teal-50">
            <h2 className="text-xl font-bold mb-4 text-teal-900">Daily Intention</h2>
            {/* onSaveSuccess now calls our async fetch function */}
            <JournalForm onSaveSuccess={fetchEntries} />
          </section>
          
          <div className="bg-teal-800 p-6 rounded-3xl text-white shadow-lg">
             <h3 className="font-bold mb-2">Self-Care Tip</h3>
             <p className="text-teal-100 text-sm italic">"Take five deep breaths before you start writing your thoughts today."</p>
          </div>
        </div>

        {/* Right Column: Feed of Reflections */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-2xl font-bold text-teal-900">Recent Reflections</h2>
            <span className="text-sm font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
              {entries.length} Total Entries
            </span>
          </div>
          
          <div className="grid gap-6">
            {loading ? (
              <div className="text-center p-10 text-teal-600 animate-pulse">Loading reflections...</div>
            ) : entries.length === 0 ? (
              <div className="bg-white/50 p-20 text-center text-gray-400 italic rounded-3xl border-2 border-dashed border-teal-100">
                Your journey starts here. Write your first reflection on the left.
              </div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id || entry.createdAt} className="bg-white p-6 rounded-3xl shadow-sm border border-teal-50 transition hover:shadow-md">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-teal-500">
                      {entry.createdAt ? new Date(entry.createdAt).toLocaleDateString() : 'Journal Entry'}
                    </span>
                  </div>
                  <p className="text-lg leading-relaxed text-gray-800">{entry.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
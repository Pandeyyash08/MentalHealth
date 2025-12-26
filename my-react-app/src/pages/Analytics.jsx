import React, { useState } from 'react';
import MoodChart from '../components/MoodChart';
import MoodSelector from '../components/MoodSelector';
import Suggestion from '../components/Suggestion';
import { saveMoodLog } from '../Utils/storage'; // Change 'Utils' to 'utils'

const Analytics = () => {
  const [refreshChart, setRefreshChart] = useState(0);

  const handleMoodSelection = (mood) => {
    saveMoodLog(mood.id);
    console.log("Mood persisted:", mood.label);
    setRefreshChart(prev => prev + 1);
    alert(`Mood logged as ${mood.label}! Your progress chart will update shortly.`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-10 animate-fadeIn">
      <header className="space-y-2 text-left">
        <h1 className="text-3xl font-bold text-teal-900">Mental Wellness Progress</h1>
        <p className="text-slate-500">Tracking your emotional patterns over the last 7 days.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-teal-50">
            <h3 className="text-xl font-bold mb-8 text-slate-800 tracking-tight">Emotional Trends</h3>
            <div className="h-[300px] w-full">
              <MoodChart key={refreshChart} />
            </div>
            
            <div className="mt-10 border-t border-slate-100 pt-8">
              <h3 className="text-xl font-bold mb-6 text-slate-800 tracking-tight">How are you feeling right now?</h3>
              <MoodSelector onSelect={handleMoodSelection} />
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <Suggestion />
          <div className="bg-gradient-to-br from-teal-800 to-teal-900 text-white p-8 rounded-[2.5rem] shadow-xl">
            <h4 className="font-bold text-lg mb-3">AI Insight</h4>
            <p className="text-teal-100 text-sm leading-relaxed mb-6 italic">
              "Consistency is key. You've logged your mood successfully today."
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Analytics;
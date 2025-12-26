import React, { useMemo } from "react";
// Standardized lowercase import
import { getAllEntries } from "../Utils/storage"; 
import JournalCard from "./JournalCard";

function JournalList({ refresh }) {
  // useMemo caches the entries until the refresh signal is triggered
  const entries = useMemo(() => {
    try {
      const data = getAllEntries();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Storage load failed:", error);
      return [];
    }
  }, [refresh]);

  if (entries.length === 0) {
    return (
      <div className="bg-white/50 p-12 rounded-[2rem] border-2 border-dashed border-teal-100 text-center">
        <p className="text-gray-400 italic">No reflections yet. Begin your journey today.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {entries.map((entry, index) => (
        /* Use entry.id if it exists (highly recommended). 
          Fall back to 'index' only if ID is missing. 
          NEVER use Math.random() here.
        */
        <JournalCard key={entry.id || index} entry={entry} />
      ))}
    </div>
  );
}

export default JournalList;
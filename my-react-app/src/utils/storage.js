const API_URL = 'http://localhost:5000/api/entries';

// 1. GET ALL ENTRIES
export const getAllEntries = async () => {
  try {
    const response = await fetch(`${API_URL}/journal`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    // We use the 'error' variable here to satisfy the linter
    console.error("Failed to fetch journal entries:", error.message);
    return []; 
  }
};

// 2. SAVE NEW ENTRY
export const saveEntry = async (text) => {
  try {
    const response = await fetch(`${API_URL}/journal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) throw new Error('Failed to save');
    return await response.json();
  } catch (error) {
    console.error("Error saving entry:", error.message);
    return null;
  }
};

// 3. GET MOOD LOGS
export const getMoodLogs = async () => {
  try {
    const response = await fetch(`${API_URL}/moods`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch mood logs:", error.message);
    return [];
  }
};

// 4. SAVE MOOD LOG
export const saveMoodLog = async (moodId) => {
  try {
    const response = await fetch(`${API_URL}/moods`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ moodId }),
    });
    if (!response.ok) throw new Error('Failed to save mood');
    return await response.json();
  } catch (error) {
    console.error("Error saving mood log:", error.message);
    return null;
  }
};
import Entry from "../models/Entry.js";
import Mood from "../models/Mood.js";

// --- JOURNAL ENTRY LOGIC ---
export const getAllEntries = async (req, res) => {
  try {
    const entries = await Entry.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const saveEntry = async (req, res) => {
  try {
    const newEntry = await Entry.create({ text: req.body.text });
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// --- MOOD LOG LOGIC ---
export const getMoodLogs = async (req, res) => {
  try {
    const logs = await Mood.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const saveMoodLog = async (req, res) => {
  try {
    const newLog = await Mood.create({ moodId: req.body.moodId });
    res.status(201).json(newLog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

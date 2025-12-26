import express from 'express';
import { getAllEntries, saveEntry, getMoodLogs, saveMoodLog } from '../controllers/entries.js';

const router = express.Router();

router.get('/journal', getAllEntries);
router.post('/journal', saveEntry);
router.get('/moods', getMoodLogs);
router.post('/moods', saveMoodLog);

export default router;
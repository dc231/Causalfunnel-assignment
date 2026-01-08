const express = require('express');
const axios = require('axios');
const router = express.Router();
const Submission = require('../models/Submission');

// Route 1: Proxy to fetch questions 
router.get('/questions', async (req, res) => {
    try {
        const response = await axios.get('https://opentdb.com/api.php?amount=15');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch questions' });
    }
});

// Route 2: Submit Quiz Results
router.post('/submit', async (req, res) => {
    try {
        const { email, score, totalQuestions, answers } = req.body;

        const newSubmission = new Submission({
            email,
            score,
            totalQuestions,
            answers
        });

        const savedSubmission = await newSubmission.save();
        res.status(201).json(savedSubmission);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save submission', details: error.message });
    }
});

module.exports = router;
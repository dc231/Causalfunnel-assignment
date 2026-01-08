const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    score: {
        type: Number,
        required: true
    },
    totalQuestions: {
        type: Number,
        required: true
    },
    answers: [
        {
            question: String,
            userAnswer: String,
            correctAnswer: String,
            isCorrect: Boolean
        }
    ],
    submittedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Submission', submissionSchema);
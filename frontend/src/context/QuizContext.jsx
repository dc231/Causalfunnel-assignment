import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const QuizContext = createContext();

export const useQuiz = () => useContext(QuizContext);

export const QuizProvider = ({ children }) => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const [email, setEmail] = useState('');
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({}); // { 0: "Answer A", 1: "Answer B" }
    const [visitedQuestions, setVisitedQuestions] = useState(new Set([0]));
    const [quizStatus, setQuizStatus] = useState('start'); // 'start', 'active', 'finished'
    const [timer, setTimer] = useState(30 * 60); // 30 minutes in seconds
    const [loading, setLoading] = useState(false);

    // Format timer helper
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    // Fetch Questions from our Backend
    const fetchQuestions = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/api/questions`);
            if (response.data.results) {
                setQuestions(response.data.results);
                setQuizStatus('active');
            }
        } catch (error) {
            console.error("Error fetching questions:", error);
            alert("Failed to start quiz. Check backend connection.");
        } finally {
            setLoading(false);
        }
    };

    // Start Quiz
    const startQuiz = async (userEmail) => {
        setEmail(userEmail);
        await fetchQuestions();
    };

    // Handle Navigation
    const goToQuestion = (index) => {
        if (index >= 0 && index < questions.length) {
            setCurrentQuestionIndex(index);
            setVisitedQuestions(prev => new Set(prev).add(index));
        }
    };

    // Handle Answer Selection
    const selectAnswer = (answer) => {
        setUserAnswers(prev => ({
            ...prev,
            [currentQuestionIndex]: answer
        }));
    };

    // Auto-decrement timer
    useEffect(() => {
        let interval;
        if (quizStatus === 'active' && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else if (timer === 0 && quizStatus === 'active') {
            submitQuiz(); // Auto-submit when time is up
        }
        return () => clearInterval(interval);
    }, [quizStatus, timer]);

    // Submit Quiz to Backend
    const submitQuiz = async () => {
        setQuizStatus('finished');
        
        let localScore = 0;
        const formattedAnswers = questions.map((q, index) => {
            const isCorrect = userAnswers[index] === q.correct_answer;
            if (isCorrect) localScore++;
            return {
                question: q.question,
                userAnswer: userAnswers[index] || "Not Answered",
                correctAnswer: q.correct_answer,
                isCorrect
            };
        });

        const payload = {
            email,
            score: localScore,
            totalQuestions: questions.length,
            answers: formattedAnswers
        };

        try {
            await axios.post(`${API_URL}/api/submit`, payload);
        } catch (error) {
            console.error("Error submitting result:", error);
        }
    };

    const value = {
        email,
        questions,
        currentQuestionIndex,
        userAnswers,
        visitedQuestions,
        quizStatus,
        timer,
        loading,
        formatTime,
        startQuiz,
        goToQuestion,
        selectAnswer,
        submitQuiz
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
};
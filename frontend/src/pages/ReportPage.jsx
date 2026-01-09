import { useQuiz } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const ReportPage = () => {
    const { questions, userAnswers, email, score } = useQuiz();
    const navigate = useNavigate();

    // If page is refreshed and context is lost, go back home
    if (!questions.length || !email) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                <p className="text-gray-500">No result data found.</p>
                <button onClick={() => navigate('/')} className="text-primary hover:underline">
                    Go to Home
                </button>
            </div>
        );
    }

    // Helper to decode HTML entities
    const decodeHTML = (html) => {
        const txt = document.createElement('textarea');
        txt.innerHTML = html;
        return txt.value;
    };

    const calculateScore = () => {
        let correct = 0;
        questions.forEach((q, index) => {
            if (userAnswers[index] === q.correct_answer) correct++;
        });
        return correct;
    };

    const finalScore = calculateScore();

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                
                {/* Score Card */}
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed!</h1>
                    <p className="text-gray-500 mb-6">Here is your performance report for <span className="font-semibold text-primary">{email}</span></p>
                    
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-indigo-50 border-4 border-indigo-100 mb-6">
                        <div className="text-center">
                            <span className="block text-4xl font-bold text-primary">{finalScore}</span>
                            <span className="text-xs text-gray-500">out of {questions.length}</span>
                        </div>
                    </div>

                    <div className="flex justify-center gap-4">
                        <button 
                            onClick={() => window.location.href = '/'} 
                            className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            <RefreshCw size={18} /> Play Again
                        </button>
                    </div>
                </div>

                {/* Detailed Analysis */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-800">Detailed Analysis</h2>
                    
                    {questions.map((q, index) => {
                        const userAnswer = userAnswers[index];
                        const isCorrect = userAnswer === q.correct_answer;
                        const isSkipped = userAnswer === undefined;

                        return (
                            <div key={index} className={`bg-white p-6 rounded-lg border-l-4 shadow-sm ${
                                isCorrect ? 'border-l-green-500' : isSkipped ? 'border-l-yellow-400' : 'border-l-red-500'
                            }`}>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1">
                                        {isCorrect ? (
                                            <CheckCircle className="text-green-500" size={24} />
                                        ) : (
                                            <XCircle className={isSkipped ? "text-yellow-400" : "text-red-500"} size={24} />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-900 text-lg mb-3">
                                            <span className="text-gray-400 mr-2">#{index + 1}</span>
                                            {decodeHTML(q.question)}
                                        </h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                            <div className={`p-3 rounded-md ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                <span className="block text-xs opacity-75 mb-1">Your Answer</span>
                                                <span className="font-semibold">{isSkipped ? 'Skipped' : decodeHTML(userAnswer)}</span>
                                            </div>
                                            
                                            {!isCorrect && (
                                                <div className="p-3 rounded-md bg-gray-50 text-gray-700">
                                                    <span className="block text-xs opacity-75 mb-1">Correct Answer</span>
                                                    <span className="font-semibold">{decodeHTML(q.correct_answer)}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default ReportPage;
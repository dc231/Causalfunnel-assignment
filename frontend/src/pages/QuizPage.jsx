import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import Timer from '../components/Timer';
import NavigationPanel from '../components/NavigationPanel';
import { ChevronRight, ChevronLeft, CheckCircle, Loader2 } from 'lucide-react';

const QuizPage = () => {
    const { 
        questions, 
        currentQuestionIndex, 
        userAnswers, 
        goToQuestion, 
        selectAnswer, 
        submitQuiz, 
        email,
        quizStatus,
        loading 
    } = useQuiz();
    
    const navigate = useNavigate();

    // 1. Handle Loading State FIRST
    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                <p className="text-gray-600 font-medium">Preparing your quiz...</p>
            </div>
        );
    }

    // 2. Redirect ONLY if not loading and missing data
    useEffect(() => {
        if (!loading && (!email || questions.length === 0)) {
            navigate('/');
        }
    }, [email, questions, loading, navigate]);

    // 3. Handle Completion
    useEffect(() => {
        if (quizStatus === 'finished') {
            navigate('/report');
        }
    }, [quizStatus, navigate]);

    if (!questions.length) return null;

    const currentQuestion = questions[currentQuestionIndex];

    // Decode HTML Entities
    const decodeHTML = (html) => {
        const txt = document.createElement('textarea');
        txt.innerHTML = html;
        return txt.value;
    };

    // Memoize shuffled answers
    const shuffledAnswers = useMemo(() => {
        if (!currentQuestion) return [];
        const answers = [
            ...currentQuestion.incorrect_answers, 
            currentQuestion.correct_answer
        ];
        return answers.sort(() => Math.random() - 0.5);
    }, [currentQuestion]);

    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    return (
        <div className="min-h-screen bg-gray-50 p-4 flex flex-col justify-center">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4 w-full">
                
                {/* Main Quiz Area */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Header */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                            Question <span className="text-lg font-bold text-gray-900">{currentQuestionIndex + 1}</span>/{questions.length}
                        </div>
                        <Timer />
                    </div>

                    {/* Question Card */}
                <div
                    key={currentQuestionIndex}
                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col animate-fade-in">
                        <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-6 leading-snug">
                            {decodeHTML(currentQuestion.question)}
                        </h2>

                        <div className="grid grid-cols-1 gap-3 mb-6">
                            {shuffledAnswers.map((answer, idx) => {
                                const isSelected = userAnswers[currentQuestionIndex] === answer;
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => selectAnswer(answer)}
                                        className={`p-3 text-left rounded-lg border-2 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50
                                            ${isSelected 
                                                ? 'border-primary bg-indigo-50 ring-1 ring-primary' 
                                                : 'border-gray-200 bg-white'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                                                ${isSelected ? 'border-primary' : 'border-gray-300'}`}>
                                                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                                            </div>
                                            <span className="text-gray-700 font-medium">{decodeHTML(answer)}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="mt-auto flex justify-between pt-6 border-t border-gray-100">
                            <button
                                onClick={() => goToQuestion(currentQuestionIndex - 1)}
                                disabled={currentQuestionIndex === 0}
                                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={20} /> Previous
                            </button>

                            {isLastQuestion ? (
                                <button
                                    onClick={submitQuiz}
                                    className="flex items-center gap-2 px-6 py-2 bg-secondary text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-sm shadow-emerald-200"
                                >
                                    Submit Quiz <CheckCircle size={18} />
                                </button>
                            ) : (
                                <button
                                    onClick={() => goToQuestion(currentQuestionIndex + 1)}
                                    className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
                                >
                                    Next <ChevronRight size={18} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar Navigation */}
                <div className="lg:col-span-1">
                    <div className="sticky top-6">
                        <NavigationPanel />
                        <div className="mt-4 text-center">
                            <button 
                                onClick={submitQuiz}
                                className="text-sm text-red-500 hover:text-red-700 underline decoration-dotted"
                            >
                                Quit & Submit
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default QuizPage;
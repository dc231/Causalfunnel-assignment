import { useQuiz } from '../context/QuizContext';

const NavigationPanel = () => {
    const { questions, currentQuestionIndex, userAnswers, visitedQuestions, goToQuestion } = useQuiz();

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-4">Question Overview</h3>
            <div className="grid grid-cols-5 gap-2">
                {questions.map((_, index) => {
                    const isCurrent = currentQuestionIndex === index;
                    const isAnswered = userAnswers[index] !== undefined;
                    const isVisited = visitedQuestions.has(index);

                    let baseClasses = "w-10 h-10 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center border-2 ";
                    
                    if (isCurrent) {
                        baseClasses += "border-primary text-primary bg-indigo-50 ring-2 ring-indigo-200";
                    } else if (isAnswered) {
                        baseClasses += "border-secondary bg-emerald-50 text-secondary border-secondary";
                    } else if (isVisited) {
                        baseClasses += "border-yellow-400 text-yellow-600 bg-yellow-50";
                    } else {
                        baseClasses += "border-gray-200 text-gray-400 bg-gray-50";
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => goToQuestion(index)}
                            className={baseClasses}
                            title={`Question ${index + 1}`}
                        >
                            {index + 1}
                        </button>
                    );
                })}
            </div>
            
            <div className="mt-6 space-y-2 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border-2 border-secondary bg-emerald-50"></div> Answered
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border-2 border-yellow-400 bg-yellow-50"></div> Visited
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border-2 border-gray-200 bg-gray-50"></div> Not Visited
                </div>
            </div>
        </div>
    );
};

export default NavigationPanel;
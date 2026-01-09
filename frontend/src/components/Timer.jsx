import { useQuiz } from '../context/QuizContext';
import { Timer as TimerIcon } from 'lucide-react';

const Timer = () => {
    const { timer, formatTime } = useQuiz();
    
    // Alert styles based on time remaining
    const getTimerColor = () => {
        if (timer < 300) return 'text-red-600'; // Less than 5 mins
        if (timer < 600) return 'text-orange-500'; // Less than 10 mins
        return 'text-gray-700';
    };

    return (
        <div className={`flex items-center gap-2 font-mono text-xl font-bold ${getTimerColor()}`}>
            <TimerIcon className="w-6 h-6" />
            <span>{formatTime(timer)}</span>
        </div>
    );
};

export default Timer;
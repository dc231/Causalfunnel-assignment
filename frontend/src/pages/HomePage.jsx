import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { Play, Mail } from 'lucide-react';

const HomePage = () => {
    const [userEmail, setUserEmail] = useState('');
    const { startQuiz, loading } = useQuiz();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userEmail) return alert("Please enter your email");
        
        await startQuiz(userEmail);
        navigate('/quiz');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Application</h1>
                    <p className="text-gray-500">Enter your email to start the assessment</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                required
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                placeholder="you@example.com"
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-primary text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Loading Questions...' : (
                            <>
                                Start Quiz <Play size={18} />
                            </>
                        )}
                    </button>
                </form>
                
                <div className="mt-6 text-xs text-center text-gray-400">
                    <p>You will have 30 minutes to complete 15 questions.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
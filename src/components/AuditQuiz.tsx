import { useState } from 'react';
import { ChevronRight, CheckCircle } from 'lucide-react';

export function AuditQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showScore, setShowScore] = useState(false);
  const [email, setEmail] = useState('');

  const questions = [
    {
      question: 'Is your Google Business Profile claimed and verified?',
      options: ['Yes, fully optimized', 'Yes, but minimal info', 'Not sure', 'No']
    },
    {
      question: 'How many Google reviews do you have?',
      options: ['50+', '20-49', '5-19', 'Less than 5']
    },
    {
      question: 'Does your business appear in the Local Pack (top 3) for your main keyword?',
      options: ['Yes, consistently', 'Sometimes', 'Rarely', 'Never/Don\'t know']
    },
    {
      question: 'How consistent is your NAP (Name, Address, Phone) across directories?',
      options: ['100% consistent', 'Mostly consistent', 'Some variations', 'Don\'t know']
    }
  ];

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowScore(true);
    }
  };

  const calculateScore = () => {
    const scores = Object.values(answers).map((answer, idx) => {
      const optionIndex = questions[idx].options.indexOf(answer);
      return (3 - optionIndex) * 25;
    });
    return Math.round(scores.reduce((a, b) => a + b, 0) / questions.length);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks! We'll send your full detailed audit to ${email}`);
  };

  if (showScore) {
    const score = calculateScore();
    const scoreColor = score >= 75 ? 'text-green-600' : score >= 50 ? 'text-yellow-600' : 'text-red-600';
    const scoreBg = score >= 75 ? 'bg-green-50' : score >= 50 ? 'bg-yellow-50' : 'bg-red-50';

    return (
      <div className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Your Quick Score</h3>
            
            <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${scoreBg} mb-6`}>
              <span className={`text-5xl font-bold ${scoreColor}`}>{score}</span>
            </div>

            <p className="text-xl text-gray-700 mb-8">
              {score >= 75 && "Great start! But there's still room for growth."}
              {score >= 50 && score < 75 && "You have opportunities to significantly improve your local presence."}
              {score < 50 && "Major opportunities to boost your local visibility and get more customers."}
            </p>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                Want Your Full Detailed Audit?
              </h4>
              <p className="text-gray-600 mb-6">
                Get a comprehensive PDF report with specific action items, competitor analysis, and your custom growth blueprint.
              </p>
              
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all"
                >
                  Get My Full Audit Report
                </button>
              </form>
            </div>

            <button
              onClick={() => {
                setShowScore(false);
                setCurrentQuestion(0);
                setAnswers({});
              }}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Take Our Quick Assessment
          </h2>
          <p className="text-xl text-gray-600">
            Answer 4 quick questions to get an instant visibility score
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            {questions[currentQuestion].question}
          </h3>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="w-full text-left px-6 py-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group flex items-center justify-between"
              >
                <span className="font-semibold text-gray-700 group-hover:text-blue-700">
                  {option}
                </span>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
              </button>
            ))}
          </div>

          {/* Answered questions indicator */}
          {currentQuestion > 0 && (
            <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>{currentQuestion} question{currentQuestion > 1 ? 's' : ''} completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

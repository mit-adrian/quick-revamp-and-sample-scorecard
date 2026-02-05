import { useState } from "react";
import {
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
} from "lucide-react";
import { PDFPreview } from "./PDFPreview";

interface Question {
  id: string;
  question: string;
  options: { value: string; label: string; score: number }[];
}

const questions: Question[] = [
  {
    id: "google-business",
    question:
      "Do you have a Google Business Profile that's claimed and verified?",
    options: [
      {
        value: "yes-optimized",
        label: "Yes, and it's fully optimized",
        score: 10,
      },
      { value: "yes-basic", label: "Yes, but it needs updates", score: 5 },
      { value: "no", label: "No or not sure", score: 0 },
    ],
  },
  {
    id: "reviews",
    question: "How many Google reviews does your business have?",
    options: [
      { value: "50plus", label: "50+ reviews", score: 10 },
      { value: "10-50", label: "10-50 reviews", score: 7 },
      { value: "under10", label: "Under 10 reviews", score: 3 },
      { value: "none", label: "No reviews", score: 0 },
    ],
  },
  {
    id: "listings",
    question: "Are your business listings consistent across directories?",
    options: [
      {
        value: "yes",
        label: "Yes, verified on all major platforms",
        score: 10,
      },
      { value: "some", label: "Listed on some platforms", score: 5 },
      { value: "no", label: "Not sure or inconsistent", score: 0 },
    ],
  },
  {
    id: "website-mobile",
    question: "Is your website mobile-friendly and fast?",
    options: [
      { value: "yes", label: "Yes, optimized for mobile", score: 10 },
      { value: "okay", label: "Works but could be better", score: 5 },
      { value: "no", label: "No or very slow", score: 0 },
    ],
  },
  {
    id: "local-keywords",
    question: "Does your website target local keywords?",
    options: [
      { value: "yes", label: "Yes, with location pages", score: 10 },
      { value: "some", label: "Mentioned but not optimized", score: 5 },
      { value: "no", label: "No local SEO strategy", score: 0 },
    ],
  },
];

export function InteractiveAudit() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [email, setEmail] = useState("");
  const [showPDFPreview, setShowPDFPreview] = useState(false);

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [questions[currentQuestion].id]: score };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      setShowResults(true);
    }
  };

  const totalScore = Object.values(answers).reduce(
    (sum, score) => sum + score,
    0,
  );
  const maxScore = questions.length * 10;
  const percentage = Math.round((totalScore / maxScore) * 100);

  const getScoreColor = () => {
    if (percentage >= 70) return "text-green-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreIcon = () => {
    if (percentage >= 70)
      return <CheckCircle2 className="w-16 h-16 text-green-600" />;
    if (percentage >= 40)
      return <AlertCircle className="w-16 h-16 text-yellow-600" />;
    return <XCircle className="w-16 h-16 text-red-600" />;
  };

  const getScoreMessage = () => {
    if (percentage >= 70)
      return {
        title: "Great Job!",
        message:
          "Your local marketing foundation is strong, but there's still room for growth.",
      };
    if (percentage >= 40)
      return {
        title: "Good Start",
        message:
          "You have some basics in place, but significant opportunities are being missed.",
      };
    return {
      title: "Critical Gaps Found",
      message:
        "Your business is likely invisible to local customers searching online.",
    };
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setEmail("");
    setShowPDFPreview(false);
  };

  if (showResults) {
    const scoreData = getScoreMessage();

    return (
      <>
        {showPDFPreview && (
          <PDFPreview
            score={percentage}
            onClose={() => setShowPDFPreview(false)}
          />
        )}

        <div id="interactive-audit" className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">{getScoreIcon()}</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {scoreData.title}
                </h2>
                <p className="text-xl text-gray-600 mb-6">
                  {scoreData.message}
                </p>

                <div className="inline-block">
                  <div className="text-6xl font-bold mb-2">
                    <span className={getScoreColor()}>{percentage}</span>
                    <span className="text-gray-400">/100</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Your Local Marketing Score
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      percentage >= 70
                        ? "bg-green-500"
                        : percentage >= 40
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Email Capture */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  Get Your Detailed Audit Report
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  Enter your email to receive a comprehensive 10-page report
                  with:
                </p>

                <div className="grid md:grid-cols-2 gap-3 mb-6">
                  {[
                    "Complete visibility analysis",
                    "Competitor benchmarking",
                    "Priority action items",
                    "Revenue impact projections",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                  <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl whitespace-nowrap">
                    Get Full Report
                  </button>
                </div>

                {/* Sample PDF Preview Button */}
                <div className="mt-4 text-center">
                  <button
                    onClick={() => setShowPDFPreview(true)}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <FileText className="w-5 h-5" />
                    View Sample Report Preview
                  </button>
                </div>
              </div>

              <button
                onClick={resetQuiz}
                className="w-full text-gray-600 hover:text-gray-900 font-medium transition"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div id="interactive-audit" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Quick Local Marketing Assessment
          </h2>
          <p className="text-xl text-gray-600">
            Answer 5 quick questions to get your instant score
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                Complete
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {questions[currentQuestion].question}
            </h3>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.score)}
                  className="w-full text-left px-6 py-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-gray-900 group-hover:text-blue-900">
                      {option.label}
                    </span>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

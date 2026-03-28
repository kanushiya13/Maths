
import React, { useState } from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, ChevronRight, RefreshCw, Trophy } from 'lucide-react';

interface PracticeZoneProps {
  questions: Question[];
}

const PracticeZone: React.FC<PracticeZoneProps> = ({ questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleCheck = () => {
    const numericAnswer = parseFloat(userAnswer);
    const correct = Math.abs(numericAnswer - currentQuestion.answer) < 0.1;
    setIsCorrect(correct);
    setShowResult(true);
    if (correct && !showSolution) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setShowResult(false);
      setShowSolution(false);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswer('');
    setShowResult(false);
    setShowSolution(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="p-6 max-w-md mx-auto mt-12 text-center animate-bounceIn">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
            <Trophy size={48} className="text-yellow-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">Great Job!</h2>
          <p className="text-slate-500">You've completed the Practice Zone.</p>
          <div className="text-5xl font-black text-indigo-600">
            {score} / {questions.length}
          </div>
          <button
            onClick={handleReset}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto animate-fadeIn">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Practice Zone</h2>
          <p className="text-slate-500 text-sm">Question {currentIndex + 1} of {questions.length}</p>
        </div>
        <div className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full font-bold text-sm">
          Score: {score}
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 min-h-[120px] flex items-center justify-center text-center">
          <p className="text-xl font-semibold text-slate-800">
            {currentQuestion.text}
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showResult}
              placeholder="Enter your answer..."
              className="w-full p-4 pr-16 text-xl font-bold rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              onKeyDown={(e) => e.key === 'Enter' && !showResult && handleCheck()}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
              {currentQuestion.unit}
            </span>
          </div>

          {!showResult ? (
            <button
              onClick={handleCheck}
              disabled={!userAnswer}
              className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-100"
            >
              Check Answer
            </button>
          ) : (
            <div className="space-y-4">
              <div className={`p-4 rounded-2xl flex items-center gap-3 font-bold ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                {isCorrect ? 'Correct! Well done.' : `Not quite. The answer is ${currentQuestion.answer} ${currentQuestion.unit}`}
              </div>
              
              <button
                onClick={handleNext}
                className="w-full py-4 bg-slate-800 text-white font-bold rounded-2xl hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
              >
                Next Question <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {!showSolution && showResult && !isCorrect && (
          <button
            onClick={() => setShowSolution(true)}
            className="w-full text-indigo-600 text-sm font-bold hover:underline"
          >
            Show Step-by-Step Solution
          </button>
        )}

        {showSolution && (
          <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 animate-slideDown">
            <h4 className="font-bold text-indigo-800 mb-3">How to solve:</h4>
            <div className="space-y-2">
              {currentQuestion.steps.map((step, i) => (
                <p key={i} className="text-indigo-700 font-medium flex gap-2">
                  <span className="text-indigo-300 font-black">{i + 1}.</span> {step}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeZone;

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, Sparkles, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VerbsPractice = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const questions = [
    {
      sentence: "The children _____ in the park.",
      options: ["play", "happy", "blue", "park"],
      answer: "play",
      explanation: "A verb is an action word. 'Play' is something you do!"
    },
    {
      sentence: "She _____ a beautiful song.",
      options: ["loudly", "sang", "song", "pretty"],
      answer: "sang",
      explanation: "Verbs tell us what someone is doing. 'Sang' is an action!"
    },
    {
      sentence: "Please _____ your homework.",
      options: ["finish", "quick", "book", "neatly"],
      answer: "finish",
      explanation: "Verbs are the 'doing' words in a sentence. 'Finish' is the action!"
    }
  ];

  const handleAnswer = (option: string) => {
    if (selectedAnswer) return;
    
    setSelectedAnswer(option);
    const correct = option === questions[currentQuestion].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] shadow-2xl max-w-md w-full text-center border-4 border-green-100"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Trophy size={48} className="text-green-600" />
          </div>
          <h2 className="text-4xl font-serif italic text-green-900 mb-4">Action Hero!</h2>
          <p className="text-stone-600 mb-8 text-lg font-medium">
            You scored <span className="text-green-600 font-bold">{score}</span> out of {questions.length}!
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
          >
            Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 p-8 pt-24">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-widest mb-12 hover:gap-4 transition-all"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles size={12} />
                Verbs Practice
              </div>
              <h1 className="text-4xl font-serif italic text-green-900">Identify the Verb</h1>
            </div>
            <div className="text-right">
              <p className="text-stone-400 text-[10px] uppercase tracking-widest font-bold mb-1">Question</p>
              <p className="text-2xl font-serif italic text-green-900">{currentQuestion + 1} / {questions.length}</p>
            </div>
          </div>
          <div className="h-2 bg-white rounded-full overflow-hidden shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              className="h-full bg-green-600"
            />
          </div>
        </div>

        <motion.div 
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-12 rounded-[40px] shadow-xl border-4 border-white mb-8"
        >
          <p className="text-3xl text-stone-800 mb-12 font-medium leading-relaxed">
            {questions[currentQuestion].sentence}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                disabled={!!selectedAnswer}
                className={`
                  p-6 rounded-3xl text-xl font-medium transition-all border-2 text-left flex items-center justify-between
                  ${selectedAnswer === option 
                    ? (isCorrect ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700')
                    : 'bg-stone-50 border-stone-100 text-stone-600 hover:border-green-200 hover:bg-green-50'
                  }
                  ${selectedAnswer && option === questions[currentQuestion].answer && !isCorrect ? 'bg-green-50 border-green-500 text-green-700' : ''}
                `}
              >
                {option}
                {selectedAnswer === option && (
                  isCorrect ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />
                )}
                {selectedAnswer && option === questions[currentQuestion].answer && !isCorrect && (
                  <CheckCircle2 className="text-green-500" />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {selectedAnswer && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-3xl border-2 ${isCorrect ? 'bg-green-50 border-green-100 text-green-800' : 'bg-green-50 border-green-100 text-green-800'}`}
          >
            <p className="font-bold text-xs uppercase tracking-widest mb-2">
              {isCorrect ? '✨ Brilliant!' : '💡 Learning Moment'}
            </p>
            <p className="text-lg italic font-serif">{questions[currentQuestion].explanation}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default VerbsPractice;

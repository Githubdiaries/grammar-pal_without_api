import { useState } from "react";
import { Question } from "../types";

export const useQuiz = (questions: Question[], onComplete: (score: number) => void) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [matches, setMatches] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentIdx];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleMatch = (left: string, right: string) => {
    setMatches(prev => ({ ...prev, [left]: right }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
      onComplete(score);
    }
  };

  return {
    currentQuestion,
    currentIdx,
    selectedAnswer,
    score,
    showResult,
    matches,
    handleAnswer,
    handleMatch,
    handleNext,
    setShowResult,
    setCurrentIdx,
    setScore,
    setSelectedAnswer,
    setMatches
  };
};

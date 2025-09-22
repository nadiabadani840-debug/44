
import React, { useState, useEffect } from 'react';
import type { QuizQuestion } from '../types';

interface QuizProps {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
  isFinished: boolean;
  score: number;
  onRestart: () => void;
}

const Quiz: React.FC<QuizProps> = ({ question, onAnswer, questionNumber, totalQuestions, isFinished, score, onRestart }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    // Reset state for new question
    setSelectedOption(null);
    setFeedback(null);
  }, [question]);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return; // Prevent changing answer

    setSelectedOption(option);
    const isCorrect = option === question.correctAnswer;
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1000); // Wait 1 second before moving to the next question
  };
  
  const getButtonClass = (option: string) => {
    if (!selectedOption) {
      return 'bg-white hover:bg-teal-50';
    }
    if (option === selectedOption) {
      return feedback === 'correct' ? 'bg-green-500 text-white' : 'bg-red-500 text-white';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-500 text-white';
    }
    return 'bg-gray-200 text-gray-500';
  };

  if (isFinished) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-teal-800 mb-4">اكتمل الاختبار!</h2>
        <p className="text-xl text-gray-700 mb-6">
          نتيجتك هي: <span className="font-bold text-teal-600">{score}</span> من <span className="font-bold">{totalQuestions}</span>
        </p>
        <button
          onClick={onRestart}
          className="w-full py-3 px-6 bg-teal-600 text-white font-bold text-xl rounded-lg hover:bg-teal-700 transition-colors"
        >
          إعادة الاختبار
        </button>
      </div>
    );
  }


  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg mx-auto">
      <div className="mb-6">
        <p className="text-lg text-gray-600 text-center">
          السؤال {questionNumber} من {totalQuestions}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}></div>
        </div>
      </div>

      <p className="text-xl text-center font-semibold text-gray-800 mb-4">{question.questionText}</p>
      
      <div className="text-9xl font-bold text-center my-8 text-teal-600">
        {question.letterForm}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            className={`w-full py-4 px-6 text-4xl font-bold rounded-lg border-2 border-gray-200 transition-colors duration-300 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;

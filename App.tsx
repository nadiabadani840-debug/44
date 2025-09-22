
import React, { useState, useCallback, useMemo } from 'react';
import type { Letter, QuizQuestion } from './types';
import { ARABIC_ALPHABET, QUIZ_QUESTIONS } from './constants';
import AlphabetGrid from './components/AlphabetGrid';
import LetterDetail from './components/LetterDetail';
import Quiz from './components/Quiz';
import { BackArrowIcon } from './components/Icons';

const App: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [view, setView] = useState<'learn' | 'quiz'>('learn');
  const [quizQuestions] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleSelectLetter = useCallback((letter: Letter) => {
    setSelectedLetter(letter);
  }, []);

  const handleBackToGrid = useCallback(() => {
    setSelectedLetter(null);
  }, []);

  const handleSwitchView = useCallback((newView: 'learn' | 'quiz') => {
    setView(newView);
    setSelectedLetter(null); 
    if (newView === 'quiz') {
      // Reset quiz state when switching to quiz view
      setCurrentQuestionIndex(0);
      setScore(0);
      setQuizFinished(false);
    }
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  }, [currentQuestionIndex, quizQuestions.length]);

  const handleRestartQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
  }, []);
  
  const Header = useMemo(() => (
    <header className="bg-teal-600 shadow-md p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold">هيا نتعلم الحروف العربية</h1>
        <nav className="flex items-center gap-4">
          <button
            onClick={() => handleSwitchView('learn')}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${view === 'learn' ? 'bg-white text-teal-700' : 'bg-teal-700 hover:bg-teal-800'}`}
          >
            تعلم
          </button>
          <button
            onClick={() => handleSwitchView('quiz')}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${view === 'quiz' ? 'bg-white text-teal-700' : 'bg-teal-700 hover:bg-teal-800'}`}
          >
            اختبار
          </button>
        </nav>
      </div>
    </header>
  ), [view, handleSwitchView]);


  return (
    <div className="min-h-screen bg-teal-50">
      {Header}
      <main className="container mx-auto p-4 md:p-8">
        {selectedLetter && view === 'learn' ? (
          <div>
            <button
              onClick={handleBackToGrid}
              className="mb-6 flex items-center gap-2 text-teal-700 hover:text-teal-900 font-semibold transition-colors"
            >
              <BackArrowIcon />
              <span>العودة إلى كل الحروف</span>
            </button>
            <LetterDetail letter={selectedLetter} />
          </div>
        ) : view === 'learn' ? (
          <AlphabetGrid letters={ARABIC_ALPHABET} onSelectLetter={handleSelectLetter} />
        ) : (
          <Quiz 
            question={quizQuestions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={quizQuestions.length}
            isFinished={quizFinished}
            score={score}
            onRestart={handleRestartQuiz}
          />
        )}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>صنع بحب لتعلم اللغة العربية</p>
      </footer>
    </div>
  );
};

export default App;


import React from 'react';
import type { Letter } from '../types';

interface AlphabetGridProps {
  letters: Letter[];
  onSelectLetter: (letter: Letter) => void;
}

const AlphabetGrid: React.FC<AlphabetGridProps> = ({ letters, onSelectLetter }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-teal-800 mb-8">الحروف العربية</h2>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-4">
        {letters.map((letter) => (
          <button
            key={letter.char}
            onClick={() => onSelectLetter(letter)}
            className="aspect-square flex items-center justify-center text-4xl font-bold bg-teal-100 text-teal-800 rounded-xl transition-all duration-300 ease-in-out hover:bg-teal-500 hover:text-white hover:scale-110 focus:outline-none focus:ring-4 focus:ring-teal-300"
            aria-label={`Learn about the letter ${letter.name}`}
          >
            {letter.char}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AlphabetGrid;

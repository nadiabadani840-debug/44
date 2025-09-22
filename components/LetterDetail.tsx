
import React, { useState } from 'react';
import type { Letter } from '../types';
import LetterForms from './LetterForms';
import ExampleWords from './ExampleWords';
import ColoringCanvas from './ColoringCanvas';
import ColorPalette from './ColorPalette';

interface LetterDetailProps {
  letter: Letter;
}

const LetterDetail: React.FC<LetterDetailProps> = ({ letter }) => {
  const [color, setColor] = useState<string>('#4fd1c5'); // Default teal color

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("عذراً، متصفحك لا يدعم نطق النص.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-8xl font-bold text-teal-600" style={{ lineHeight: '1' }}>{letter.char}</h2>
        <p className="text-3xl text-gray-600 mt-2">{letter.name}</p>
        <button onClick={() => handleSpeak(letter.char)} className="mt-4 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition">
          استمع
        </button>
      </div>
      
      <LetterForms forms={letter.forms} onSpeak={handleSpeak} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-teal-800 mb-4 text-center">لون الحرف!</h3>
          <ColoringCanvas svgPath={letter.svgPath} color={color} />
          <ColorPalette selectedColor={color} onColorChange={setColor} />
        </div>

        <ExampleWords letter={letter.char} onSpeak={handleSpeak} />
      </div>
    </div>
  );
};

export default LetterDetail;

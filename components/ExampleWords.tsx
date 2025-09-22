
import React, { useState, useEffect, useCallback } from 'react';
import { getExampleWords } from '../services/geminiService';
import type { ExampleWord } from '../types';
import { SoundIcon } from './Icons';


interface ExampleWordsProps {
  letter: string;
  onSpeak: (text: string) => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-500"></div>
    </div>
);

const ErrorMessage: React.FC = () => (
    <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">
        <p>عفواً، حدث خطأ أثناء تحميل الأمثلة.</p>
        <p>الرجاء المحاولة مرة أخرى لاحقاً.</p>
    </div>
);

const ExampleWords: React.FC<ExampleWordsProps> = ({ letter, onSpeak }) => {
  const [words, setWords] = useState<ExampleWord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchWords = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const exampleWords = await getExampleWords(letter);
      if (exampleWords.length > 0 && exampleWords[0].word === "خطأ") {
        setError(true);
        setWords([]);
      } else {
        setWords(exampleWords);
      }
    } catch (err) {
      setError(true);
      setWords([]);
    } finally {
      setLoading(false);
    }
  }, [letter]);

  useEffect(() => {
    fetchWords();
  }, [fetchWords]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-teal-800 mb-4 text-center">كلمات كمثال</h3>
      <div className="space-y-4 min-h-[200px]">
        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage />}
        {!loading && !error && words.map((wordData) => (
          <div key={wordData.word} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
            <img
              src={`https://picsum.photos/seed/${wordData.imageKeyword}/100/100`}
              alt={wordData.description}
              className="w-20 h-20 rounded-md object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3">
                 <p className="text-3xl font-bold text-teal-800">{wordData.word}</p>
                 <button onClick={() => onSpeak(wordData.word)} className="text-teal-500 hover:text-teal-700 transition" aria-label={`Listen to ${wordData.word}`}>
                    <SoundIcon />
                 </button>
              </div>
              <p className="text-gray-600 text-sm">{wordData.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExampleWords;


import React from 'react';
import { Letter } from '../types';
import { SoundIcon } from './Icons';


interface LetterFormsProps {
  forms: Letter['forms'];
  onSpeak: (text: string) => void;
}

const FormCard: React.FC<{ title: string; form: string; onSpeak: (text: string) => void; }> = ({ title, form, onSpeak }) => (
  <div className="bg-teal-100 p-4 rounded-lg flex flex-col items-center justify-center text-center">
    <h4 className="text-lg font-semibold text-teal-700">{title}</h4>
    <p className="text-5xl font-bold my-2 text-teal-900">{form}</p>
    <button onClick={() => onSpeak(form)} className="text-teal-600 hover:text-teal-800 transition" aria-label={`Listen to ${title} form`}>
      <SoundIcon />
    </button>
  </div>
);


const LetterForms: React.FC<LetterFormsProps> = ({ forms, onSpeak }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-teal-800 mb-4 text-center">أشكال الحرف</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <FormCard title="منفصل" form={forms.isolated} onSpeak={onSpeak} />
        <FormCard title="في البداية" form={forms.initial} onSpeak={onSpeak} />
        <FormCard title="في الوسط" form={forms.medial} onSpeak={onSpeak} />
        <FormCard title="في النهاية" form={forms.final} onSpeak={onSpeak} />
      </div>
    </div>
  );
};

export default LetterForms;


import type { Letter, QuizQuestion } from './types';

export const ARABIC_ALPHABET: Letter[] = [
  { char: 'ا', name: 'ألف', forms: { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا' }, svgPath: 'M 64.93,12.75 H 51.07 L 49,90 H 67 Z' },
  { char: 'ب', name: 'باء', forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' }, svgPath: 'M 88.5,72.5 C 70,75, 40,75, 20,70 C 15,68, 12,65, 12,60 C 12,50, 80,50, 90,60 C 92,65, 90,70, 88.5,72.5 Z M 50,82 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ت', name: 'تاء', forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' }, svgPath: 'M 88.5,72.5 C 70,75, 40,75, 20,70 C 15,68, 12,65, 12,60 C 12,50, 80,50, 90,60 C 92,65, 90,70, 88.5,72.5 Z M 40,40 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 60,40 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ث', name: 'ثاء', forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' }, svgPath: 'M 88.5,72.5 C 70,75, 40,75, 20,70 C 15,68, 12,65, 12,60 C 12,50, 80,50, 90,60 C 92,65, 90,70, 88.5,72.5 Z M 40,40 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 60,40 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 50,25 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ج', name: 'جيم', forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' }, svgPath: 'M 85,35 C 70,30, 40,30, 25,35 C 20,38, 18,42, 20,45 L 30,42 C 15,55, 15,80, 35,90 C 55,100, 80,95, 90,80 C 85,60, 80,45, 85,35 Z M 55,65 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ح', name: 'حاء', forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' }, svgPath: 'M 85,35 C 70,30, 40,30, 25,35 C 20,38, 18,42, 20,45 L 30,42 C 15,55, 15,80, 35,90 C 55,100, 80,95, 90,80 C 85,60, 80,45, 85,35 Z' },
  { char: 'خ', name: 'خاء', forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' }, svgPath: 'M 85,35 C 70,30, 40,30, 25,35 C 20,38, 18,42, 20,45 L 30,42 C 15,55, 15,80, 35,90 C 55,100, 80,95, 90,80 C 85,60, 80,45, 85,35 Z M 55,20 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'د', name: 'دال', forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد' }, svgPath: 'M 75,88 C 50,95, 25,85, 20,60 C 18,45, 30,30, 45,25 L 75,45 C 80,55, 80,75, 75,88 Z' },
  { char: 'ذ', name: 'ذال', forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ' }, svgPath: 'M 75,88 C 50,95, 25,85, 20,60 C 18,45, 30,30, 45,25 L 75,45 C 80,55, 80,75, 75,88 Z M 55,10 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ر', name: 'راء', forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر' }, svgPath: 'M 70,20 C 60,30, 40,60, 30,80 C 25,90, 28,95, 35,92 C 45,88, 55,80, 60,70 Z' },
  { char: 'ز', name: 'زاي', forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز' }, svgPath: 'M 70,20 C 60,30, 40,60, 30,80 C 25,90, 28,95, 35,92 C 45,88, 55,80, 60,70 Z M 60,10 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'س', name: 'سين', forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' }, svgPath: 'M 90,60 C 85,50, 75,50, 70,55 C 65,50, 55,50, 50,55 C 45,50, 35,55, 30,60 C 10,70, 10,90, 40,90 C 70,90, 80,80, 90,60 Z' },
  { char: 'ش', name: 'شين', forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' }, svgPath: 'M 90,60 C 85,50, 75,50, 70,55 C 65,50, 55,50, 50,55 C 45,50, 35,55, 30,60 C 10,70, 10,90, 40,90 C 70,90, 80,80, 90,60 Z M 50,35 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 70,35 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 60,20 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ص', name: 'صاد', forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' }, svgPath: 'M 20,70 C 40,55, 70,55, 85,65 C 95,70, 95,60, 85,55 C 70,45, 40,50, 20,65 L 15,60 C 10,75, 15,90, 40,90 C 65,90, 75,80, 70,70 Z' },
  { char: 'ض', name: 'ضاد', forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' }, svgPath: 'M 20,70 C 40,55, 70,55, 85,65 C 95,70, 95,60, 85,55 C 70,45, 40,50, 20,65 L 15,60 C 10,75, 15,90, 40,90 C 65,90, 75,80, 70,70 Z M 75,30 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ط', name: 'طاء', forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' }, svgPath: 'M 20,70 C 40,55, 70,55, 90,65 C 100,70, 100,60, 90,55 C 70,45, 40,50, 20,65 C 15,70, 15,80, 20,85 C 40,95, 70,95, 90,80 M 80,10 L 75,90' },
  { char: 'ظ', name: 'ظاء', forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' }, svgPath: 'M 20,70 C 40,55, 70,55, 90,65 C 100,70, 100,60, 90,55 C 70,45, 40,50, 20,65 C 15,70, 15,80, 20,85 C 40,95, 70,95, 90,80 M 80,10 L 75,90 M 60,30 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ع', name: 'عين', forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' }, svgPath: 'M 75,30 C 65,25, 50,28, 45,35 C 40,30, 30,30, 25,35 C 10,50, 15,80, 40,90 C 60,100, 80,90, 85,70 C 80,50, 80,35, 75,30 Z' },
  { char: 'غ', name: 'غين', forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' }, svgPath: 'M 75,30 C 65,25, 50,28, 45,35 C 40,30, 30,30, 25,35 C 10,50, 15,80, 40,90 C 60,100, 80,90, 85,70 C 80,50, 80,35, 75,30 Z M 65,15 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ف', name: 'فاء', forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' }, svgPath: 'M 88.5,72.5 C 70,75, 40,75, 20,70 C 15,68, 12,65, 12,60 C 12,50, 80,50, 90,60 C 92,65, 90,70, 88.5,72.5 Z M 65,35 a 10,10 0 1,0 0,20 a 10,10 0 1,0 0,-20 M 65,25 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ق', name: 'قاف', forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' }, svgPath: 'M 80,60 C 85,75, 70,90, 50,90 C 30,90, 15,75, 20,60 C 25,45, 40,40, 50,40 C 60,40, 75,45, 80,60 Z M 65,30 a 12,12 0 1,0 0,24 a 12,12 0 1,0 0,-24 M 45,20 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 65,20 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ك', name: 'كاف', forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' }, svgPath: 'M 85,20 L 30,85 C 25,90, 20,90, 15,85 L 20,80 C 40,75, 70,50, 80,25 Z M 65,45 C 60,55, 50,55, 45,50 C 50,45, 55,45, 60,50 Z' },
  { char: 'ل', name: 'لام', forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' }, svgPath: 'M 75,10 C 70,30, 65,60, 60,80 C 55,95, 40,95, 25,80 C 10,65, 15,40, 30,30' },
  { char: 'م', name: 'ميم', forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' }, svgPath: 'M 40,40 a 15,15 0 1,0 0,30 a 15,15 0 1,0 0,-30 M 40,55 L 40,90 L 30,90' },
  { char: 'ن', name: 'نون', forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' }, svgPath: 'M 80,50 C 70,80, 30,80, 20,50 C 15,40, 25,30, 35,35 M 50,30 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
  { char: 'ه', name: 'هاء', forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' }, svgPath: 'M 50,50 m -40,0 a 40,40 0 1,0 80,0 a 40,40 0 1,0 -80,0 M 50,50 m -15,0 a 15,15 0 1,0 30,0 a 15,15 0 1,0 -30,0' },
  { char: 'و', name: 'واو', forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو' }, svgPath: 'M 50,30 a 15,15 0 1,0 0,30 a 15,15 0 1,0 0,-30 M 50,45 C 40,60, 30,80, 20,90' },
  { char: 'ي', name: 'ياء', forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' }, svgPath: 'M 80,40 C 70,30, 50,35, 40,50 C 25,70, 30,90, 50,90 C 70,90, 85,75, 90,60 M 25,80 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z M 35,80 a 5,5 0 1,0 0,10 a 5,5 0 1,0 0,-10 Z' },
];

// A small, static set of quiz questions. In a real app, this could be generated dynamically.
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { questionText: "ما هو الحرف الذي يأتي بهذا الشكل في وسط الكلمة؟", letterForm: "ـبـ", options: ["ن", "ب", "ت"], correctAnswer: "ب" },
  { questionText: "أي حرف هذا في بداية الكلمة؟", letterForm: "جـ", options: ["ح", "خ", "ج"], correctAnswer: "ج" },
  { questionText: "ما هو الحرف الذي ينتهي بهذا الشكل؟", letterForm: "ـل", options: ["ك", "ا", "ل"], correctAnswer: "ل" },
  { questionText: "ما هو هذا الحرف المستقل؟", letterForm: "ش", options: ["س", "ش", "ص"], correctAnswer: "ش" },
  { questionText: "أي حرف هذا في وسط الكلمة؟", letterForm: "ـعـ", options: ["غ", "ع", "ف"], correctAnswer: "ع" },
  { questionText: "ما هو الحرف الذي يبدأ هكذا؟", letterForm: "فـ", options: ["ف", "ق", "غ"], correctAnswer: "ف" },
  { questionText: "ما هو هذا الحرف في نهاية الكلمة؟", letterForm: "ـم", options: ["ن", "م", "ل"], correctAnswer: "م" },
];


export interface Letter {
  char: string;
  name: string;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  svgPath: string;
}

export interface ExampleWord {
  word: string;
  description: string;
  imageKeyword: string;
}

export interface QuizQuestion {
  questionText: string;
  letterForm: string;
  options: string[];
  correctAnswer: string;
}

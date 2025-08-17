export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit?: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: Record<string, number>;
  score: number;
  isCompleted: boolean;
  startTime: Date;
  endTime?: Date;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: Array<{
    questionId: string;
    userAnswer: number;
    correctAnswer: number;
    isCorrect: boolean;
  }>;
  timeTaken: number;
}

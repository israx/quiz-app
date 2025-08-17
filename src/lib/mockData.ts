import { Quiz } from '@/types/quiz';

export const sampleQuiz: Quiz = {
  id: 'sample-quiz-1',
  title: 'General Knowledge Quiz',
  description: 'Test your general knowledge with this interactive quiz!',
  timeLimit: 300, // 5 minutes in seconds
  questions: [
    {
      id: 'q1',
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
      explanation: 'Paris is the capital and most populous city of France.'
    },
    {
      id: 'q2',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
      explanation: 'Mars is called the Red Planet due to its reddish appearance caused by iron oxide on its surface.'
    },
    {
      id: 'q3',
      question: 'What is the largest mammal in the world?',
      options: ['African Elephant', 'Blue Whale', 'Giraffe', 'Polar Bear'],
      correctAnswer: 1,
      explanation: 'The Blue Whale is not only the largest mammal but also the largest animal ever known to have lived on Earth.'
    },
    {
      id: 'q4',
      question: 'In which year did World War II end?',
      options: ['1944', '1945', '1946', '1947'],
      correctAnswer: 1,
      explanation: 'World War II ended in 1945 with the surrender of Japan on September 2, 1945.'
    },
    {
      id: 'q5',
      question: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Au', 'Ag'],
      correctAnswer: 2,
      explanation: 'Au is the chemical symbol for gold, derived from the Latin word "aurum".'
    }
  ]
};

export const quizzes: Quiz[] = [sampleQuiz];

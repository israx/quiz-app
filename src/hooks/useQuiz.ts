import { useState, useCallback, useMemo } from 'react';
import { Quiz, QuizState, QuizResult, Question } from '@/types/quiz';

export function useQuiz(quiz: Quiz) {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    answers: {},
    score: 0,
    isCompleted: false,
    startTime: new Date(),
  });

  const currentQuestion = useMemo(() => {
    return quiz.questions[state.currentQuestionIndex];
  }, [quiz.questions, state.currentQuestionIndex]);

  const progress = useMemo(() => {
    return ((state.currentQuestionIndex + 1) / quiz.questions.length) * 100;
  }, [state.currentQuestionIndex, quiz.questions.length]);

  const canGoNext = useMemo(() => {
    return state.currentQuestionIndex < quiz.questions.length - 1;
  }, [state.currentQuestionIndex, quiz.questions.length]);

  const canGoPrevious = useMemo(() => {
    return state.currentQuestionIndex > 0;
  }, [state.currentQuestionIndex]);

  const hasAnsweredCurrent = useMemo(() => {
    return currentQuestion?.id in state.answers;
  }, [currentQuestion?.id, state.answers]);

  const selectAnswer = useCallback((answerIndex: number) => {
    if (!currentQuestion) return;

    setState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQuestion.id]: answerIndex,
      },
    }));
  }, [currentQuestion]);

  const goToNext = useCallback(() => {
    if (!canGoNext) return;

    setState(prev => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
    }));
  }, [canGoNext]);

  const goToPrevious = useCallback(() => {
    if (!canGoPrevious) return;

    setState(prev => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex - 1,
    }));
  }, [canGoPrevious]);

  const completeQuiz = useCallback(() => {
    const endTime = new Date();
    let score = 0;

    // Calculate score
    quiz.questions.forEach(question => {
      const userAnswer = state.answers[question.id];
      if (userAnswer === question.correctAnswer) {
        score++;
      }
    });

    setState(prev => ({
      ...prev,
      score,
      isCompleted: true,
      endTime,
    }));
  }, [quiz.questions, state.answers]);

  const getResults = useCallback((): QuizResult | null => {
    if (!state.isCompleted || !state.endTime) return null;

    const timeTaken = Math.floor((state.endTime.getTime() - state.startTime.getTime()) / 1000);
    const percentage = Math.round((state.score / quiz.questions.length) * 100);

    const answers = quiz.questions.map(question => ({
      questionId: question.id,
      userAnswer: state.answers[question.id] ?? -1,
      correctAnswer: question.correctAnswer,
      isCorrect: state.answers[question.id] === question.correctAnswer,
    }));

    return {
      score: state.score,
      totalQuestions: quiz.questions.length,
      percentage,
      answers,
      timeTaken,
    };
  }, [state.isCompleted, state.endTime, state.score, state.startTime, quiz.questions, state.answers]);

  const resetQuiz = useCallback(() => {
    setState({
      currentQuestionIndex: 0,
      answers: {},
      score: 0,
      isCompleted: false,
      startTime: new Date(),
    });
  }, []);

  return {
    state,
    currentQuestion,
    progress,
    canGoNext,
    canGoPrevious,
    hasAnsweredCurrent,
    selectAnswer,
    goToNext,
    goToPrevious,
    completeQuiz,
    getResults,
    resetQuiz,
  };
}

import React from 'react';
import { Quiz as QuizType } from '@/types/quiz';
import { useQuiz } from '@/hooks/useQuiz';
import { ProgressBar } from './ProgressBar';
import { Question } from './Question';
import { QuizNavigation } from './QuizNavigation';
import { QuizResults } from './QuizResults';
import styles from './Quiz.module.css';

interface QuizProps {
  quiz: QuizType;
  className?: string;
}

export function Quiz({ quiz, className = '' }: QuizProps) {
  const {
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
  } = useQuiz(quiz);

  if (state.isCompleted) {
    const results = getResults();
    if (results) {
      return (
        <div className={`${styles.quiz} ${className}`}>
          <QuizResults result={results} onRestart={resetQuiz} />
        </div>
      );
    }
  }

  if (!currentQuestion) {
    return (
      <div className={`${styles.quiz} ${className}`}>
        <div className={styles['quiz__error']}>
          <h2>Error: No questions available</h2>
          <p>Please try reloading the page.</p>
        </div>
      </div>
    );
  }

  const isLastQuestion = state.currentQuestionIndex === quiz.questions.length - 1;
  const selectedAnswer = state.answers[currentQuestion.id];

  return (
    <div className={`${styles.quiz} ${className}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <header className={styles['quiz__header']}>
        <h1 className={styles['quiz__title']}>{quiz.title}</h1>
        <p className={styles['quiz__description']}>{quiz.description}</p>
      </header>

      <main id="main-content" className={styles['quiz__main']}>
        <ProgressBar
          progress={progress}
          currentQuestion={state.currentQuestionIndex + 1}
          totalQuestions={quiz.questions.length}
          className={styles['quiz__progress']}
        />

        <div className={styles['quiz__question-container']}>
          <Question
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onAnswerSelect={selectAnswer}
            questionNumber={state.currentQuestionIndex + 1}
            className={styles['quiz__question']}
          />
        </div>

        <QuizNavigation
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          hasAnsweredCurrent={hasAnsweredCurrent}
          isLastQuestion={isLastQuestion}
          onPrevious={goToPrevious}
          onNext={goToNext}
          onComplete={completeQuiz}
          className={styles['quiz__navigation']}
        />
      </main>

      <div 
        className="sr-only" 
        aria-live="polite" 
        aria-atomic="true"
        role="status"
      >
        Question {state.currentQuestionIndex + 1} of {quiz.questions.length}
        {hasAnsweredCurrent && ', answer selected'}
      </div>
    </div>
  );
}

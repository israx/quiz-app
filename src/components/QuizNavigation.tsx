import React from 'react';
import styles from './QuizNavigation.module.css';

interface QuizNavigationProps {
  canGoPrevious: boolean;
  canGoNext: boolean;
  hasAnsweredCurrent: boolean;
  isLastQuestion: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onComplete: () => void;
  className?: string;
}

export function QuizNavigation({
  canGoPrevious,
  canGoNext,
  hasAnsweredCurrent,
  isLastQuestion,
  onPrevious,
  onNext,
  onComplete,
  className = ''
}: QuizNavigationProps) {
  return (
    <div className={`${styles['quiz-nav']} ${className}`}>
      <button
        type="button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`${styles['quiz-nav__button']} ${styles['quiz-nav__button--secondary']}`}
        aria-label="Go to previous question"
      >
        <span className={styles['quiz-nav__button-icon']} aria-hidden="true">
          ←
        </span>
        Previous
      </button>

      <div className={styles['quiz-nav__center']}>
        {!hasAnsweredCurrent && (
          <p className={styles['quiz-nav__hint']} aria-live="polite">
            Please select an answer to continue
          </p>
        )}
      </div>

      {isLastQuestion ? (
        <button
          type="button"
          onClick={onComplete}
          disabled={!hasAnsweredCurrent}
          className={`${styles['quiz-nav__button']} ${styles['quiz-nav__button--primary']}`}
          aria-label="Complete quiz and view results"
        >
          Complete Quiz
          <span className={styles['quiz-nav__button-icon']} aria-hidden="true">
            ✓
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext || !hasAnsweredCurrent}
          className={`${styles['quiz-nav__button']} ${styles['quiz-nav__button--primary']}`}
          aria-label="Go to next question"
        >
          Next
          <span className={styles['quiz-nav__button-icon']} aria-hidden="true">
            →
          </span>
        </button>
      )}
    </div>
  );
}

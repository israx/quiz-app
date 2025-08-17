import React from 'react';
import { QuizResult } from '@/types/quiz';
import styles from './QuizResults.module.css';

interface QuizResultsProps {
  result: QuizResult;
  onRestart: () => void;
  className?: string;
}

export function QuizResults({ result, onRestart, className = '' }: QuizResultsProps) {
  const { score, totalQuestions, percentage, answers, timeTaken } = result;
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return styles['quiz-results__score--excellent'];
    if (percentage >= 60) return styles['quiz-results__score--good'];
    if (percentage >= 40) return styles['quiz-results__score--fair'];
    return styles['quiz-results__score--poor'];
  };

  const getScoreMessage = (percentage: number) => {
    if (percentage >= 80) return 'Excellent work!';
    if (percentage >= 60) return 'Good job!';
    if (percentage >= 40) return 'Not bad, keep practicing!';
    return 'Keep studying and try again!';
  };

  return (
    <div className={`${styles['quiz-results']} ${className}`} role="region" aria-label="Quiz Results">
      <div className={styles['quiz-results__header']}>
        <h2 className={styles['quiz-results__title']}>Quiz Complete!</h2>
        <p className={styles['quiz-results__subtitle']}>
          Here are your results
        </p>
      </div>

      <div className={styles['quiz-results__score-section']}>
        <div className={`${styles['quiz-results__score']} ${getScoreColor(percentage)}`}>
          <span className={styles['quiz-results__percentage']} aria-label={`You scored ${percentage} percent`}>
            {percentage}%
          </span>
          <span className={styles['quiz-results__fraction']}>
            {score} out of {totalQuestions}
          </span>
        </div>
        
        <p className={styles['quiz-results__message']} aria-live="polite">
          {getScoreMessage(percentage)}
        </p>
      </div>

      <div className={styles['quiz-results__stats']}>
        <div className={styles['quiz-results__stat']}>
          <span className={styles['quiz-results__stat-label']}>Questions Correct</span>
          <span className={styles['quiz-results__stat-value']}>{score}</span>
        </div>
        
        <div className={styles['quiz-results__stat']}>
          <span className={styles['quiz-results__stat-label']}>Total Questions</span>
          <span className={styles['quiz-results__stat-value']}>{totalQuestions}</span>
        </div>
        
        <div className={styles['quiz-results__stat']}>
          <span className={styles['quiz-results__stat-label']}>Time Taken</span>
          <span className={styles['quiz-results__stat-value']}>{formatTime(timeTaken)}</span>
        </div>
      </div>

      <div className={styles['quiz-results__breakdown']}>
        <h3 className={styles['quiz-results__breakdown-title']}>Question Breakdown</h3>
        
        <div className={styles['quiz-results__answers']}>
          {answers.map((answer, index) => (
            <div 
              key={answer.questionId}
              className={`${styles['quiz-results__answer']} ${
                answer.isCorrect 
                  ? styles['quiz-results__answer--correct'] 
                  : styles['quiz-results__answer--incorrect']
              }`}
            >
              <div className={styles['quiz-results__answer-header']}>
                <span className={styles['quiz-results__answer-number']}>
                  Question {index + 1}
                </span>
                <span 
                  className={styles['quiz-results__answer-status']}
                  aria-label={answer.isCorrect ? 'Correct answer' : 'Incorrect answer'}
                >
                  {answer.isCorrect ? '✓' : '✗'}
                </span>
              </div>
              
              <div className={styles['quiz-results__answer-details']}>
                {!answer.isCorrect && answer.userAnswer !== -1 && (
                  <p className={styles['quiz-results__user-answer']}>
                    <span className={styles['quiz-results__label']}>Your answer:</span>
                    Option {String.fromCharCode(65 + answer.userAnswer)}
                  </p>
                )}
                
                {!answer.isCorrect && (
                  <p className={styles['quiz-results__correct-answer']}>
                    <span className={styles['quiz-results__label']}>Correct answer:</span>
                    Option {String.fromCharCode(65 + answer.correctAnswer)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles['quiz-results__actions']}>
        <button
          type="button"
          onClick={onRestart}
          className={styles['quiz-results__restart-button']}
          aria-label="Start quiz again"
        >
          <span className={styles['quiz-results__button-icon']} aria-hidden="true">
            ↻
          </span>
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}

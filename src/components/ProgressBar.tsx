import React from 'react';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  progress: number;
  currentQuestion: number;
  totalQuestions: number;
  className?: string;
}

export function ProgressBar({ 
  progress, 
  currentQuestion, 
  totalQuestions, 
  className = '' 
}: ProgressBarProps) {
  return (
    <div className={`${styles['progress-bar']} ${className}`}>
      <div className={styles['progress-bar__header']}>
        <h2 className={styles['progress-bar__title']}>
          Question {currentQuestion} of {totalQuestions}
        </h2>
        <span className={styles['progress-bar__percentage']} aria-live="polite">
          {Math.round(progress)}% Complete
        </span>
      </div>
      
      <div 
        className={styles['progress-bar__track']}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Quiz progress: ${Math.round(progress)} percent complete`}
      >
        <div 
          className={styles['progress-bar__fill']}
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className={styles['progress-bar__labels']}>
        <span className={styles['progress-bar__label']}>Start</span>
        <span className={styles['progress-bar__label']}>Complete</span>
      </div>
    </div>
  );
}

import React, { useId } from 'react';
import { Question as QuestionType } from '@/types/quiz';
import styles from './Question.module.css';

interface QuestionProps {
  question: QuestionType;
  selectedAnswer?: number;
  onAnswerSelect: (answerIndex: number) => void;
  questionNumber: number;
  className?: string;
}

export function Question({
  question,
  selectedAnswer,
  onAnswerSelect,
  questionNumber,
  className = ''
}: QuestionProps) {
  const questionId = useId();
  const groupName = `question-${question.id}`;

  return (
    <div className={`${styles.question} ${className}`}>
      <div className={styles['question__header']}>
        <h3 
          id={questionId}
          className={styles['question__title']}
        >
          {question.question}
        </h3>
      </div>

      <fieldset 
        className={styles['question__options']}
        aria-labelledby={questionId}
      >
        <legend className="sr-only">
          Question {questionNumber}: {question.question}
        </legend>
        
        {question.options.map((option, index) => {
          const optionId = `${questionId}-option-${index}`;
          const isSelected = selectedAnswer === index;
          
          return (
            <div 
              key={index}
              className={`${styles['question__option']} ${
                isSelected ? styles['question__option--selected'] : ''
              }`}
            >
              <input
                type="radio"
                id={optionId}
                name={groupName}
                value={index}
                checked={isSelected}
                onChange={() => onAnswerSelect(index)}
                className={styles['question__radio']}
                aria-describedby={isSelected ? `${optionId}-description` : undefined}
              />
              
              <label 
                htmlFor={optionId}
                className={styles['question__label']}
              >
                <span className={styles['question__option-indicator']} aria-hidden="true">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className={styles['question__option-text']}>
                  {option}
                </span>
              </label>
              
              {isSelected && (
                <div 
                  id={`${optionId}-description`}
                  className="sr-only"
                >
                  Selected answer: {option}
                </div>
              )}
            </div>
          );
        })}
      </fieldset>
    </div>
  );
}

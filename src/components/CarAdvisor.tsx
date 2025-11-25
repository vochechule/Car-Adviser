'use client';

import { useState } from 'react';
import { QuestionSlide } from './QuestionSlide';
import { ResultsSlide } from './ResultsSlide';
import { ProgressBar } from './ProgressBar';
import { questions } from '../data/questions';
import { generateRecommendation } from '../lib/recommendation';
import { UserPreferences } from '../types';

export function CarAdvisor() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [preferences, setPreferences] = useState<UserPreferences>({});
  const [isComplete, setIsComplete] = useState(false);

  const totalSlides = questions.length;
  const progress = (currentSlide / totalSlides) * 100;

  const handleAnswer = (questionId: string, answer: string | string[]) => {
    const newPreferences = {
      ...preferences,
      [questionId]: answer
    };
    setPreferences(newPreferences);
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setIsComplete(true);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const restart = () => {
    setCurrentSlide(0);
    setPreferences({});
    setIsComplete(false);
  };

  if (isComplete) {
    const recommendation = generateRecommendation(preferences);
    return (
      <ResultsSlide 
        recommendation={recommendation}
        preferences={preferences}
        onRestart={restart}
      />
    );
  }

  const currentQuestion = questions[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header s logem */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🚗 Car Adviser
          </h1>
          <p className="text-lg text-gray-600">
            Najděte své ideální auto v několika krocích
          </p>
        </div>

        {/* Progress bar */}
        <ProgressBar progress={progress} currentStep={currentSlide + 1} totalSteps={totalSlides} />

        {/* Otázka */}
        <QuestionSlide
          question={currentQuestion}
          answer={preferences[currentQuestion.id as keyof UserPreferences]}
          onAnswer={(answer) => handleAnswer(currentQuestion.id, answer)}
          onNext={nextSlide}
          onPrev={prevSlide}
          canGoNext={preferences[currentQuestion.id as keyof UserPreferences] !== undefined}
          canGoPrev={currentSlide > 0}
          isLast={currentSlide === totalSlides - 1}
        />
      </div>
    </div>
  );
}
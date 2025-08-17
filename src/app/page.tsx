'use client';

import React from 'react';
import { Quiz } from '@/components/Quiz';
import { sampleQuiz } from '@/lib/mockData';

export default function Home() {
  return (
    <main>
      <Quiz quiz={sampleQuiz} />
    </main>
  );
}

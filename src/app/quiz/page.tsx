import { Suspense } from 'react';
import QuizPageClient from '@/components/date-night/QuizPageClient';
import Loading from '@/app/loading';
import { SENSES_ORDER, QUIZ_QUESTIONS } from '@/lib/quiz-data';

export default async function QuizPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const questionIndex = parseInt(searchParams.q || '0', 10);

  const allQuestions = QUIZ_QUESTIONS;

  const sortedQuestions = SENSES_ORDER.map(sense => {
    const question = allQuestions.find(q => q.sense === sense);
    if (!question) {
      throw new Error(`Missing question for sense: ${sense}`);
    }
    return question;
  });

  if (questionIndex >= sortedQuestions.length) {
    return (
      <main className="flex items-center justify-center min-h-screen p-8">
        <p>Índice de pregunta inválido.</p>
      </main>
    );
  }

  const currentQuestion = sortedQuestions[questionIndex];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <Suspense fallback={<Loading />}>
        <QuizPageClient
          questionIndex={questionIndex}
          question={currentQuestion}
        />
      </Suspense>
    </main>
  );
}

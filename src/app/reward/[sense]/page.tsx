import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import RewardPageClient from '@/components/date-night/RewardPageClient';
import Loading from '@/app/loading';
import { SENSES_ORDER } from '@/lib/quiz-data';

// Enable dynamic rendering for searchParams
export const dynamic = 'force-dynamic';

export default function RewardPage({
  params,
  searchParams,
}: {
  params: { sense: string };
  searchParams: { partnerName?: string; q?: string };
}) {
  const sense = params.sense;
  const partnerName = searchParams.partnerName || 'mi amor';
  const questionIndex = parseInt(searchParams.q || '0', 10);

  const capitalizedSense = sense.charAt(0).toUpperCase() + sense.slice(1);
  if (!SENSES_ORDER.includes(capitalizedSense as any)) {
    notFound();
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full p-4 sm:p-6 md:p-8">
      <Suspense fallback={<Loading />}>
        <RewardPageClient
          sense={capitalizedSense as (typeof SENSES_ORDER)[number]}
          partnerName={partnerName}
          questionIndex={questionIndex}
        />
      </Suspense>
    </main>
  );
}

import { generateQuizIntroduction } from '@/ai/flows/generate-quiz-introduction';
import HomePageClient from '@/components/date-night/HomePageClient';
import { Heart } from 'lucide-react';

export default async function Home() {
  let introduction =
    'Hola mi amor, ¿lista para una pequeña aventura? He preparado un quiz solo para nosotros. Cada pregunta es un paso en nuestro camino y recuerda... responde con el corazón, porque al final te espera una sorpresa muy especial. ¡Comencemos!';
  try {
    introduction = await generateQuizIntroduction({});
  } catch (error) {
    console.error('Failed to generate quiz introduction:', error);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 text-center">
      <div className="w-full max-w-2xl">
        <HomePageClient introduction={introduction} />
      </div>
    </main>
  );
}

import type { ComponentType } from 'react';
import { z } from 'zod';
import { Eye, Ear, Hand, Wind, UtensilsCrossed, type LucideProps } from 'lucide-react';

export const SENSES_ORDER = ['Sight', 'Hearing', 'Touch', 'Smell', 'Taste'] as const;
export type Sense = (typeof SENSES_ORDER)[number];

export const SENSE_DETAILS: Record<
  Sense,
  { title: string; icon: ComponentType<LucideProps> }
> = {
  Sight: { title: 'Vista', icon: Eye },
  Hearing: { title: 'Oído', icon: Ear },
  Touch: { title: 'Tacto', icon: Hand },
  Smell: { title: 'Olfato', icon: Wind },
  Taste: { title: 'Gusto', icon: UtensilsCrossed },
};

const QuizQuestionSchema = z.object({
  questionText: z.string(),
  sense: z.enum(SENSES_ORDER),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
});

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    questionText: "Si nuestro amor fuera un componente de UI, ¿cuál sería y por qué? ¿Un botón que siempre quieres presionar, un 'modal' que captura toda tu atención, o un 'loader' que indica que lo mejor está por venir?",
    sense: 'Sight',
    difficulty: 'Easy',
  },
  {
    questionText: "Si nuestra relación fuera un podcast de tecnología, ¿sobre qué sería nuestro primer episodio y cómo se llamaría? Pista: piensa en nuestro 'stack' de amor.",
    sense: 'Hearing',
    difficulty: 'Medium',
  },
  {
    questionText: "Si un abrazo tuyo fuera un comando en la terminal, ¿qué proceso 'mataría' para reiniciar mi día con la mejor energía?",
    sense: 'Touch',
    difficulty: 'Easy',
  },
  {
    questionText: "El 'aroma' de un nuevo proyecto de software es emocionante. ¿Qué 'fragancia' (tecnología o lenguaje) crees que deberíamos explorar juntos en nuestro próximo 'proyecto' de fin de semana?",
    sense: 'Smell',
    difficulty: 'Medium',
  },
  {
    questionText: "Si tuvieras que 'debuggear' nuestra cena perfecta, ¿qué 'ingrediente' (o momento) le añadirías para que el 'output' fuera aún más delicioso?",
    sense: 'Taste',
    difficulty: 'Hard',
  },
];

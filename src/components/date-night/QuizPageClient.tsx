'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import type { GenerateQuizQuestionsOutput } from '@/ai/flows/generate-quiz-questions';
import { SENSES_ORDER, SENSE_DETAILS } from '@/lib/quiz-data';
import { ArrowRight, Heart } from 'lucide-react';

type QuizPageClientProps = {
  partnerName: string;
  questionIndex: number;
  question: GenerateQuizQuestionsOutput['questions'][0];
};

export default function QuizPageClient({
  partnerName,
  questionIndex,
  question,
}: QuizPageClientProps) {
  const router = useRouter();
  const totalQuestions = SENSES_ORDER.length;
  const progressValue = ((questionIndex + 1) / totalQuestions) * 100;
  const senseDetails = SENSE_DETAILS[question.sense];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/reward/${question.sense.toLowerCase()}?partnerName=${partnerName}&q=${questionIndex}`);
  };

  return (
    <motion.div
      key={questionIndex}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl"
    >
      <Card className="overflow-hidden shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="p-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-bold text-primary flex items-center gap-2">
              <senseDetails.icon className="w-5 h-5" />
              {senseDetails.title}
            </span>
            <span className="text-sm font-bold text-muted-foreground">
              Pregunta {questionIndex + 1} de {totalQuestions}
            </span>
          </div>
          <CardTitle className="font-headline text-3xl md:text-4xl !leading-tight">
            {question.questionText}
          </CardTitle>
          <CardDescription className="mt-4 text-base">
            Piensa bien tu respuesta, {partnerName} está esperando...
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="p-8 pt-0">
            <Textarea
              placeholder="Escribe tu respuesta con amor..."
              className="min-h-[120px] text-lg"
              required
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch p-8 pt-0 gap-6">
            <Button type="submit" size="lg" className="h-14 text-lg w-full">
              Revelar mi Premio <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <div className="space-y-2">
              <Progress value={progressValue} className="h-3" />
              <p className="text-center text-sm text-muted-foreground">Progreso de la Sorpresa</p>
            </div>
          </CardFooter>
        </form>
      </Card>
    </motion.div>
  );
}

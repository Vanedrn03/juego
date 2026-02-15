'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { SENSES_ORDER, SENSE_DETAILS, type QuizQuestion } from '@/lib/quiz-data';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

type QuizPageClientProps = {
  questionIndex: number;
  question: QuizQuestion;
};

export default function QuizPageClient({
  questionIndex,
  question,
}: QuizPageClientProps) {
  const router = useRouter();
  const [answer, setAnswer] = useState('');
  const totalQuestions = SENSES_ORDER.length;
  const progressValue = ((questionIndex + 1) / totalQuestions) * 100;
  const senseDetails = SENSE_DETAILS[question.sense];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const storedAnswers = JSON.parse(
      localStorage.getItem('quizAnswers') || '[]'
    );
    storedAnswers.push({ question: question.questionText, answer });
    localStorage.setItem('quizAnswers', JSON.stringify(storedAnswers));

    router.push(`/reward/${question.sense.toLowerCase()}?q=${questionIndex}`);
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
            Piensa bien tu respuesta, tu amor está esperando...
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="p-8 pt-0">
            <Textarea
              placeholder="Escribe tu respuesta con amor..."
              className="min-h-[120px] text-lg"
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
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

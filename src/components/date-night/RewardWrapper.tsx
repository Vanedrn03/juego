'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, PartyPopper } from 'lucide-react';
import { type Sense, SENSE_DETAILS } from '@/lib/quiz-data';

type RewardWrapperProps = {
  sense: Sense;
  isLastReward: boolean;
  nextHref: string;
  children: React.ReactNode;
};

export default function RewardWrapper({
  sense,
  isLastReward,
  nextHref,
  children,
}: RewardWrapperProps) {
  const router = useRouter();
  const senseDetails = SENSE_DETAILS[sense];

  const handleNext = () => {
    if (!isLastReward) {
      router.push(nextHref);
    }
  };

  const handlePlayAgain = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('quizAnswers');
    }
    router.push('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl"
    >
      <Card className="overflow-hidden shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center p-8 bg-secondary/30">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            <senseDetails.icon className="w-16 h-16 text-primary mx-auto mb-4" />
          </motion.div>
          <CardTitle className="font-headline text-4xl">
            ¡Premio para tu {senseDetails.title}!
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            Por tu maravillosa respuesta, has desbloqueado una recompensa.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-8">
            {children}
        </CardContent>

        {isLastReward ? (
          <CardFooter className="p-8 pt-0">
            <Button onClick={handlePlayAgain} className="w-full text-lg h-14" size="lg" variant="secondary">
              <PartyPopper className="mr-2 h-5 w-5" />
              Jugar de nuevo
            </Button>
          </CardFooter>
        ) : (
          <CardFooter className="p-8 pt-0">
            <Button onClick={handleNext} className="w-full text-lg h-14" size="lg">
              Siguiente Pregunta
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  );
}

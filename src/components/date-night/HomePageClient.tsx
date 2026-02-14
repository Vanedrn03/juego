'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart } from 'lucide-react';

export default function HomePageClient({ introduction }: { introduction: string }) {
  const router = useRouter();

  function onStart() {
    router.push(`/quiz?q=0`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-2xl mx-auto overflow-hidden shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center p-8 bg-secondary/30">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <Heart className="w-16 h-16 text-primary mx-auto mb-4" fill="currentColor" />
          </motion.div>
          <CardTitle className="font-headline text-4xl">Noche de Cita Sorpresa</CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            {introduction}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 pb-0">
            <p className="text-center text-lg">¿Estás lista para comenzar?</p>
        </CardContent>
        <CardFooter className="p-8">
            <Button onClick={onStart} className="w-full text-lg h-14" size="lg">
            <Heart className="mr-2 h-5 w-5" />
            Comenzar Aventura
            </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

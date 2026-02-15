'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';
import { Heart, PartyPopper, Share2, BookOpen, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Answer = {
  question: string;
  answer: string;
};

export default function TasteReward() {
  const placeholder = placeholderData.placeholderImages.find(
    (p) => p.id === 'romantic-dinner'
  );
  const [answers, setAnswers] = useState<Answer[]>([]);

  useEffect(() => {
    const storedAnswers = JSON.parse(
      localStorage.getItem('quizAnswers') || '[]'
    );
    setAnswers(storedAnswers);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: '¡Tenemos una cita!',
          text: `¡Has ganado una cena romántica!`,
          url: window.location.href,
        })
        .catch(console.error);
    }
  };

  const handleDownload = () => {
    const title = 'Juego de los Sentidos - Vuestras Respuestas\n\n';
    const fileContent = answers
      .map(
        (a, i) =>
          `P: ${a.question}\nR: ${a.answer}\n`
      )
      .join('\n---\n\n');

    const blob = new Blob([title, fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'juego-de-los-sentidos-respuestas.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
    >
      <div className="mb-8">
        <PartyPopper className="w-20 h-20 text-primary mx-auto animate-bounce" />
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-secondary-foreground mt-4">
          ¡Felicidades, mi amor!
        </h2>
        <p className="text-xl text-muted-foreground mt-2">
          Has llegado al final de esta aventura. ¡Aquí está la recompensa más
          grande de todas!
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-card rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        <Heart className="absolute -top-8 -left-8 w-32 h-32 text-primary/10 transform -rotate-12" />
        <Heart className="absolute -bottom-12 -right-10 w-40 h-40 text-primary/10 transform rotate-12" />

        <div className="relative z-10">
          {placeholder && (
            <div className="mb-6 rounded-lg overflow-hidden aspect-video relative shadow-lg">
              <Image
                src={placeholder.imageUrl}
                alt={placeholder.description}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={placeholder.imageHint}
                priority
              />
            </div>
          )}

          <h3 className="font-headline text-4xl text-primary">
            Una Cena Inolvidable
          </h3>
          <p className="text-lg text-foreground my-4">
            Estoy invitándote a cenar al lugar que tú elijas, el día que tú
            quieras. Es mi manera de decirte cuánto te amo y lo mucho que
            disfruto nuestro tiempo juntos.
          </p>
          <p className="text-base font-bold text-muted-foreground">
            Prepárate para una noche llena de sabor, risas y mucho amor.
          </p>

          <Button onClick={handleShare} className="mt-8" variant="secondary">
            <Share2 className="mr-2 h-4 w-4" />
            Compartir Sorpresa
          </Button>
        </div>
      </div>
      {answers.length > 0 && (
        <Card className="max-w-3xl mx-auto mt-8 text-left">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2 font-headline text-3xl">
                <BookOpen className="w-8 h-8 text-primary" />
                Nuestro Diario de Aventura
              </CardTitle>
              <Button onClick={handleDownload} variant="outline" size="icon" aria-label="Descargar Respuestas">
                <Download className="w-6 h-6 text-primary" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {answers.map((item, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-foreground/80">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}

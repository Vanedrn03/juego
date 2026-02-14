'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';
import { Gift } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function SmellReward() {
  const perfumePlaceholder = placeholderData.placeholderImages.find(p => p.id === 'perfume-bottle');

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-2xl font-headline text-foreground mb-4">Un Regalo para tu Olfato</h3>
      <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
        Porque adoro cómo hueles, he preparado una sorpresa que deleitará tu sentido del olfato.
      </p>

      <div className="max-w-md mx-auto">
        <Card className="flex flex-col">
          <CardContent className="p-6 flex-1 flex flex-col items-center justify-center">
            <Gift className="w-12 h-12 text-primary mb-4" />
            <h4 className="font-headline text-2xl text-secondary-foreground mb-2">Un perfume para ti</h4>
            <p className="text-muted-foreground flex-grow">
              Un vale para que elijas el perfume que más te guste, el mes que tú decidas. ¡Para que siempre huelas increíble!
            </p>
          </CardContent>
          {perfumePlaceholder && (
            <div className="aspect-video relative overflow-hidden rounded-b-lg">
              <Image
                src={perfumePlaceholder.imageUrl}
                alt={perfumePlaceholder.description}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={perfumePlaceholder.imageHint}
              />
            </div>
          )}
        </Card>
      </div>
    </motion.div>
  );
}

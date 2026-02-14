'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import placeholderData from '@/lib/placeholder-images.json';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function SightReward() {
  const placeholder = placeholderData.placeholderImages.find(p => p.id === 'sight-collage');

  return (
    <div className="text-center">
      <h3 className="text-2xl font-headline text-foreground mb-4">Un collage de lo que amo de ti</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        He preparado esta imagen especial solo para ti. Representa algunas de las cosas que me encantan y que me recuerdan a ti. ¡Espero que te guste!
      </p>

      <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden flex items-center justify-center border border-border">
        {placeholder ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full h-full relative"
          >
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              style={{ objectFit: 'cover' }}
              data-ai-hint={placeholder.imageHint}
              priority
            />
          </motion.div>
        ) : (
            <Alert variant="destructive" className="w-auto">
              <AlertTitle>¡Oops! Algo salió mal</AlertTitle>
              <AlertDescription>
                No se pudo cargar la imagen del collage.
              </AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}

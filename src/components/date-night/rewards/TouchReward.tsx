'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';
import { Film, Ticket } from 'lucide-react';

export default function TouchReward({ partnerName }: { partnerName: string }) {
  const placeholder = placeholderData.placeholderImages.find(p => p.id === 'cozy-movie-night');

  return (
    <motion.div 
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-2xl font-headline text-foreground mb-4">Para sentirnos cerquita</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        He preparado este vale para que lo canjeemos por una noche de películas, abrazos y mucho calorcito.
      </p>
      
      <div className="max-w-2xl mx-auto border-4 border-dashed border-primary/50 rounded-2xl p-6 bg-secondary/30 relative">
        <Ticket className="absolute top-4 left-4 w-12 h-12 text-primary/30 transform -rotate-12" />
        <Ticket className="absolute bottom-4 right-4 w-12 h-12 text-primary/30 transform rotate-12" />
        
        <div className="text-center space-y-4">
            <Film className="w-16 h-16 mx-auto text-primary" />
            <h4 className="font-headline text-3xl text-secondary-foreground">Vale por una Noche de Pelis</h4>
            <p className="text-lg">
                Válido para una sesión de cine en casa con tu persona favorita. 
                Incluye: selección de películas a tu gusto, mantas calientitas y abrazos ilimitados.
            </p>
            <p className="font-bold text-primary text-xl">
                Canjeable cualquier día que quieras, {partnerName}.
            </p>
        </div>
        
        {placeholder && (
          <div className="mt-6 rounded-lg overflow-hidden aspect-video relative">
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-50"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

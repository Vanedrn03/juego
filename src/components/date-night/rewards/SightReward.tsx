'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { generateAnimatedSightCollage } from '@/ai/flows/generate-animated-sight-collage';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function SightReward({ partnerName }: { partnerName: string }) {
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function generateVideo() {
      try {
        setIsLoading(true);
        const result = await generateAnimatedSightCollage({});
        setVideoUri(result.videoDataUri);
      } catch (error) {
        console.error('Failed to generate sight collage:', error);
        toast({
          variant: 'destructive',
          title: 'Error al generar el video',
          description: 'Hubo un problema al crear tu collage animado. Por favor, intenta de nuevo.',
        });
        setVideoUri(null); // Explicitly set to null on error
      } finally {
        setIsLoading(false);
      }
    }

    generateVideo();
  }, [toast]);

  return (
    <div className="text-center">
      <h3 className="text-2xl font-headline text-foreground mb-4">Un collage de lo que amo de ti</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        He creado esta animación especial solo para ti, {partnerName}. Representa algunas de las cosas que me encantan y que me recuerdan a ti. ¡Espero que te guste!
      </p>

      <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden flex items-center justify-center border border-border">
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4 text-secondary-foreground"
          >
            <Loader2 className="h-12 w-12 animate-spin" />
            <p className="font-semibold">Renderizando tu sorpresa visual...</p>
            <p className="text-sm text-muted-foreground">Esto puede tardar un momento.</p>
          </motion.div>
        )}
        
        {!isLoading && videoUri && (
          <motion.video
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            src={videoUri}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            Tu navegador no soporta videos.
          </motion.video>
        )}
        
        {!isLoading && !videoUri && (
            <Alert variant="destructive" className="w-auto">
              <AlertTitle>¡Oops! Algo salió mal</AlertTitle>
              <AlertDescription>
                No se pudo generar el collage de video.
              </AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}

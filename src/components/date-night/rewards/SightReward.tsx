'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { generateAnimatedSightCollage } from '@/ai/flows/generate-animated-sight-collage';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Loader2, Clapperboard, RefreshCw } from 'lucide-react';

export default function SightReward() {
  const [videoDataUri, setVideoDataUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const generateVideo = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await generateAnimatedSightCollage({});
      setVideoDataUri(result.videoDataUri);
    } catch (e: any) {
      console.error(e);
      setError('No se pudo generar la sorpresa de video. Por favor, inténtalo de nuevo más tarde.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    generateVideo();
  }, [generateVideo]);

  return (
    <div className="text-center">
      <h3 className="text-2xl font-headline text-foreground mb-4">Un collage animado para ti</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        He preparado este video especial solo para ti, con algunas de tus cosas favoritas. ¡Espero que te guste!
      </p>

      <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden flex items-center justify-center border border-border">
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4 text-primary"
          >
            <Loader2 className="w-12 h-12 animate-spin" />
            <p className="font-headline text-lg">Generando tu sorpresa de video...</p>
            <p className="text-sm text-muted-foreground">(Esto puede tardar hasta un minuto)</p>
          </motion.div>
        )}
        {error && !isLoading && (
            <div className="flex flex-col items-center gap-4">
                <Alert variant="destructive" className="w-auto">
                  <AlertTitle>¡Oops! Algo salió mal</AlertTitle>
                  <AlertDescription>
                    {error}
                  </AlertDescription>
                </Alert>
                <Button onClick={generateVideo}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reintentar
                </Button>
            </div>
        )}
        {videoDataUri && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full h-full"
          >
            <video
              src={videoDataUri}
              controls
              autoPlay
              loop
              className="w-full h-full object-cover"
            >
              Tu navegador no soporta el tag de video.
            </video>
          </motion.div>
        )}
        {!isLoading && !error && !videoDataUri && (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Clapperboard className="w-12 h-12" />
                <p>No se encontró el video.</p>
            </div>
        )}
      </div>
    </div>
  );
}

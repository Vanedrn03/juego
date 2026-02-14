import { Heart } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-50">
      <Heart className="w-16 h-16 text-primary animate-heart-beat" fill="currentColor" />
      <p className="mt-4 text-lg font-headline text-primary-foreground">Cargando...</p>
    </div>
  );
}

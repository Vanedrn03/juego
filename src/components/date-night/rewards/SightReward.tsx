'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import placeholderData from '@/lib/placeholder-images.json';

type PlaceholderImage = (typeof placeholderData.placeholderImages)[number];

export default function SightReward() {
  const imageIds = [
    'sushi-platter',
    'bat-superhero-toy',
    'green-dinosaur-toy',
    'minecraft-blocks',
  ];

  const images = imageIds
    .map((id) =>
      placeholderData.placeholderImages.find((p) => p.id === id)
    )
    .filter((p): p is PlaceholderImage => !!p);

  return (
    <div className="text-center">
      <h3 className="text-2xl font-headline text-foreground mb-4">
        Un collage de imágenes para ti
      </h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        He preparado esta galería especial solo para ti, con algunas de tus
        cosas favoritas. ¡Haz clic en las imágenes para ver las sorpresas!
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Carousel className="w-full max-w-2xl mx-auto">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                {'linkUrl' in image && image.linkUrl ? (
                  <a
                    href={image.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="p-1">
                      <Card>
                        <CardContent className="relative aspect-video flex items-center justify-center p-0 overflow-hidden rounded-lg">
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            style={{ objectFit: 'cover' }}
                            data-ai-hint={image.imageHint}
                            priority={index === 0}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </a>
                ) : (
                  <div className="p-1">
                    <Card>
                      <CardContent className="relative aspect-video flex items-center justify-center p-0 overflow-hidden rounded-lg">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          style={{ objectFit: 'cover' }}
                          data-ai-hint={image.imageHint}
                          priority={index === 0}
                        />
                      </CardContent>
                    </Card>
                  </div>
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:inline-flex" />
          <CarouselNext className="hidden sm:inline-flex" />
        </Carousel>
      </motion.div>
    </div>
  );
}

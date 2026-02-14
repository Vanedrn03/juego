'use client';
import { motion } from 'framer-motion';

export default function HearingReward({ partnerName }: { partnerName: string }) {
  const spotifyTrackId = '6b37xrsNCWYIUphFBazqD6';

  return (
    <motion.div 
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-2xl font-headline text-foreground mb-4">Una canción para tus oídos</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        Esta canción siempre me hace pensar en ti, {partnerName}. Dale play y déjate llevar por la música.
      </p>
      
      <div className="w-full max-w-lg mx-auto">
        <iframe
          style={{ borderRadius: '12px' }}
          src={`https://open.spotify.com/embed/track/${spotifyTrackId}?utm_source=generator&theme=0`}
          width="100%"
          height="152"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify Player for Me Gustas Tu"
          className="shadow-lg border-0"
        ></iframe>
      </div>
    </motion.div>
  );
}

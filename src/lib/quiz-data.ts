import type { ComponentType } from 'react';
import { Eye, Ear, Hand, Wind, UtensilsCrossed, type LucideProps } from 'lucide-react';

export const SENSES_ORDER = ['Sight', 'Hearing', 'Touch', 'Smell', 'Taste'] as const;

export type Sense = (typeof SENSES_ORDER)[number];

export const SENSE_DETAILS: Record<
  Sense,
  { title: string; icon: ComponentType<LucideProps> }
> = {
  Sight: { title: 'Vista', icon: Eye },
  Hearing: { title: 'Oído', icon: Ear },
  Touch: { title: 'Tacto', icon: Hand },
  Smell: { title: 'Olfato', icon: Wind },
  Taste: { title: 'Gusto', icon: UtensilsCrossed },
};

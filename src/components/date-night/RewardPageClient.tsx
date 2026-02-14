'use client';

import { SENSES_ORDER, type Sense } from '@/lib/quiz-data';
import HearingReward from './rewards/HearingReward';
import SightReward from './rewards/SightReward';
import SmellReward from './rewards/SmellReward';
import TasteReward from './rewards/TasteReward';
import TouchReward from './rewards/TouchReward';
import RewardWrapper from './RewardWrapper';

const rewardComponents: Record<Sense, React.ComponentType<{ partnerName: string }>> = {
  Sight: SightReward,
  Hearing: HearingReward,
  Touch: TouchReward,
  Smell: SmellReward,
  Taste: TasteReward,
};

type RewardPageClientProps = {
  sense: Sense;
  partnerName: string;
  questionIndex: number;
};

export default function RewardPageClient({
  sense,
  partnerName,
  questionIndex,
}: RewardPageClientProps) {
  const RewardComponent = rewardComponents[sense];
  const isLastReward = questionIndex === SENSES_ORDER.length - 1;

  const nextQuestionIndex = questionIndex + 1;
  const nextHref = isLastReward
    ? '#' // No next button on the last reward
    : `/quiz?partnerName=${partnerName}&q=${nextQuestionIndex}`;

  return (
    <RewardWrapper
      sense={sense}
      isLastReward={isLastReward}
      nextHref={nextHref}
    >
      <RewardComponent partnerName={partnerName} />
    </RewardWrapper>
  );
}

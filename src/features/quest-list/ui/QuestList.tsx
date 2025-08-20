import React from 'react';
import { QuestCard } from '../../../entities/quest/ui';
import type { Quest } from '../../../entities/quest';

interface QuestListProps {
  quests: Quest[];
  className?: string;
}

export const QuestList: React.FC<QuestListProps> = ({ quests, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </div>
  );
};

import React from 'react';
import type { Quest } from '../index';

interface QuestCardProps {
  quest: Quest;
  className?: string;
}

export const QuestCard: React.FC<QuestCardProps> = ({ quest, className = '' }) => {
  const getActionButton = () => {
    switch (quest.actionType) {
      case 'check':
        return (
          <button className="bg-white text-black px-8 py-3 rounded-[52px] font-medium text-[23px] leading-[5.22] tracking-[-8%] tenor-sans">
            Check
          </button>
        );
      case 'download':
        return (
          <button className="bg-white text-black px-8 py-3 rounded-[52px] font-medium text-[23px] leading-[5.22] tracking-[-8%] tenor-sans">
            Download
          </button>
        );
      case 'input':
        return (
          <div className="bg-white text-black px-8 py-3 rounded-[52px] font-medium text-[23px] leading-[5.22] tracking-[-8%] tenor-sans">
            Enter your UID
          </div>
        );
      default:
        return null;
    }
  };

  const getStatusButton = () => {
    if (quest.status === 'completed') {
      return (
        <div className="bg-[rgba(255,255,255,0.1)] text-white px-8 py-3 rounded-[52px] font-medium text-[23px] leading-[5.22] tracking-[-8%] tenor-sans">
          Completed
        </div>
      );
    }
    return getActionButton();
  };

  return (
    <div className={`bg-[rgba(116,116,116,0.1)] rounded-[52px] p-6 flex items-center justify-between ${className}`}>
      <div className="text-white font-medium text-[25px] leading-[4.8] tracking-[-8%] tenor-sans">
        {quest.title}
      </div>
      <div className="flex-shrink-0">
        {getStatusButton()}
      </div>
    </div>
  );
};

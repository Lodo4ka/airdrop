import type { Quest } from '../../entities/quest';

export const mockQuests: Quest[] = [
  {
    id: '1',
    title: 'Subscribe to Twitter',
    status: 'pending',
    actionType: 'check'
  },
  {
    id: '2',
    title: 'Like a post',
    status: 'pending',
    actionType: 'check'
  },
  {
    id: '3',
    title: 'Retweet post',
    status: 'pending',
    actionType: 'check'
  },
  {
    id: '4',
    title: 'Link your Twitter account',
    status: 'pending',
    actionType: 'check'
  },
  {
    id: '5',
    title: 'Link your e-mail address',
    status: 'completed',
    actionType: 'check'
  },
  {
    id: '6',
    title: 'Download our launcher',
    status: 'active',
    actionType: 'download'
  },
  {
    id: '7',
    title: 'Enter your UID',
    status: 'active',
    actionType: 'input'
  }
];

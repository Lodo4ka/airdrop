export interface Quest {
  id: string;
  title: string;
  status: 'pending' | 'completed' | 'active';
  action?: string;
  actionType?: 'check' | 'download' | 'input';
}

export interface PrizeTier {
  id: string;
  winners: number;
  amount: number;
  description: string;
}

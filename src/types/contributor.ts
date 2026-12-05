export interface Badge {
  name: string;
  icon: 'tree' | 'award' | 'leaf' | 'trophy';
}

export interface Contributor {
  name: string;
  avatar: string;
  treesPlanted: number;
  durstSold: number;
  badges: Badge[];
  rank: number;
}